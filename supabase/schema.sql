-- ════════════════════════════════════════════════════════════
-- ESQUEMA COMPLETO DE LA BASE DE DATOS — 9¾ Academy (Cambridge)
-- Ejecutar en Supabase → SQL Editor. Se puede ejecutar varias veces:
-- no borra datos (alumnos, resultados y writings se conservan).
-- Sustituye a seguridad.sql.
-- ════════════════════════════════════════════════════════════
--
-- ROLES (profiles.role)
--   · student : alumno. Tiene nivel y pertenece a un grupo.
--   · teacher : profesora. Tiene uno o varios grupos.
--   · admin   : dirección. Ve y gestiona todo.
--
-- TABLAS
--   · profiles : un perfil por cuenta de Auth.
--   · groups   : grupos de clase.
--   · group_teachers : qué profesoras lleva cada grupo (una o varias).
--   · results  : notas de los ejercicios autocorregidos.
--   · writings : textos que envían los alumnos + feedback de la profesora.
--
-- QUIÉN VE QUÉ (RLS)
--   · Alumno    → su perfil, su grupo, sus profesoras, sus resultados y writings.
--   · Profesora → sus grupos, las profesoras con las que los comparte,
--                 los alumnos de sus grupos y sus resultados/writings.
--   · Admin     → todo.
--   · Crear/borrar cuentas: solo la Edge Function "admin-users".
--   · Enviar y corregir writings: solo con las funciones submit_writing y
--     review_writing (así nadie puede ponerse nota a sí mismo).
-- ════════════════════════════════════════════════════════════


-- ────────────────────────────────────────────────────────────
-- 1. TABLAS
-- ────────────────────────────────────────────────────────────

create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  username    text not null unique,
  full_name   text not null,
  level       text,
  role        text not null default 'student',
  created_at  timestamptz not null default now()
);

create table if not exists public.results (
  id           bigint generated always as identity primary key,
  user_id      uuid not null references public.profiles(id) on delete cascade,
  exam         text not null,
  part         text not null,
  exercise_id  text not null,
  score        integer not null,
  completed_at timestamptz not null default now()
);

create table if not exists public.groups (
  id          uuid primary key default gen_random_uuid(),
  name        text not null check (char_length(btrim(name)) between 1 and 80),
  level       text check (level in ('A1', 'A2', 'B1', 'B2', 'C1')),
  teacher_id  uuid references public.profiles(id) on delete set null,  -- antiguo, sin uso: ver group_teachers
  created_at  timestamptz not null default now()
);

-- Profesoras de cada grupo (puede haber varias). Al borrar el grupo o la
-- profesora solo desaparece la asignación.
create table if not exists public.group_teachers (
  group_id    uuid not null references public.groups(id)   on delete cascade,
  teacher_id  uuid not null references public.profiles(id) on delete cascade,
  created_at  timestamptz not null default now(),
  primary key (group_id, teacher_id)
);

create table if not exists public.writings (
  id                   uuid primary key default gen_random_uuid(),
  student_id           uuid not null references public.profiles(id) on delete cascade,
  level                text not null,
  task_type            text not null,
  prompt_id            text,
  prompt_title         text not null,
  prompt_text          text not null,
  content              text not null check (char_length(content) between 1 and 20000),
  word_count           integer not null,
  status               text not null default 'submitted' check (status in ('submitted', 'reviewed')),
  submitted_at         timestamptz not null default now(),
  -- Corrección (la rellena la profesora con review_writing)
  feedback             text,
  score_content        smallint check (score_content       between 0 and 5),
  score_communicative  smallint check (score_communicative between 0 and 5),
  score_organisation   smallint check (score_organisation  between 0 and 5),
  score_language       smallint check (score_language      between 0 and 5),
  reviewed_by          uuid references public.profiles(id) on delete set null,
  reviewed_at          timestamptz
);


-- ────────────────────────────────────────────────────────────
-- 2. BORRAR POLÍTICAS ANTERIORES (se recrean abajo)
-- ────────────────────────────────────────────────────────────
do $$
declare p record;
begin
  for p in
    select policyname, tablename from pg_policies
    where schemaname = 'public' and tablename in ('profiles', 'results', 'groups', 'group_teachers', 'writings')
  loop
    execute format('drop policy %I on public.%I', p.policyname, p.tablename);
  end loop;
end $$;


-- ────────────────────────────────────────────────────────────
-- 3. AJUSTES SOBRE LA TABLA profiles QUE YA EXISTÍA
-- ────────────────────────────────────────────────────────────

-- role pasa a ser texto con 3 valores posibles (antes solo student/admin)
alter table public.profiles alter column role drop default;
alter table public.profiles alter column role type text using role::text;
alter table public.profiles alter column role set default 'student';
alter table public.profiles drop constraint if exists profiles_role_check;
alter table public.profiles add  constraint profiles_role_check
  check (role in ('student', 'teacher', 'admin'));

-- Las profesoras y el admin no tienen nivel; los alumnos sí
alter table public.profiles alter column level drop not null;

-- Quitar primero las reglas antiguas de nivel (la vieja permitía level = 'admin')
alter table public.profiles drop constraint if exists profiles_level_check;
alter table public.profiles drop constraint if exists profiles_student_level_check;

-- Limpiar niveles antiguos: quien no es alumno, sin nivel; ' b2 ' → 'B2', '' → null
update public.profiles set level = null
  where role <> 'student' and level is not null;
update public.profiles set level = nullif(upper(btrim(level)), '')
  where level is distinct from nullif(upper(btrim(level)), '');

-- "not valid": las reglas se aplican a los usuarios nuevos y a los cambios,
-- sin fallar por filas antiguas raras
alter table public.profiles add  constraint profiles_level_check
  check (level is null or level in ('A1', 'A2', 'B1', 'B2', 'C1')) not valid;
alter table public.profiles add  constraint profiles_student_level_check
  check (role <> 'student' or level is not null) not valid;

-- Grupo del alumno
alter table public.profiles
  add column if not exists group_id uuid references public.groups(id) on delete set null;

-- Último acceso a la plataforma (lo apunta la web con touch_last_seen)
alter table public.profiles add column if not exists last_seen_at timestamptz;

-- Antes cada grupo tenía una sola profesora (groups.teacher_id): pasarla a
-- group_teachers y vaciar la columna, para que al volver a ejecutar este
-- archivo no reaparezca una profesora que ya se quitó del grupo.
insert into public.group_teachers (group_id, teacher_id)
  select id, teacher_id from public.groups where teacher_id is not null
  on conflict do nothing;
update public.groups set teacher_id = null where teacher_id is not null;


-- ────────────────────────────────────────────────────────────
-- 4. ÍNDICES (para que las consultas de RLS y listados vayan rápidas)
-- ────────────────────────────────────────────────────────────
create index if not exists profiles_group_id_idx        on public.profiles (group_id);
drop   index if exists public.groups_teacher_id_idx;
create index if not exists group_teachers_teacher_idx   on public.group_teachers (teacher_id);
create index if not exists results_user_completed_idx   on public.results  (user_id, completed_at desc);
create index if not exists writings_student_idx         on public.writings (student_id, submitted_at desc);
create index if not exists writings_status_idx          on public.writings (status, submitted_at desc);


-- ────────────────────────────────────────────────────────────
-- 5. FUNCIONES AUXILIARES PARA RLS
-- security definer: leen profiles sin pasar por su propia RLS
-- (si no, habría recursión infinita).
-- ────────────────────────────────────────────────────────────

create or replace function public.is_admin()
returns boolean language sql security definer stable set search_path = '' as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;

-- ¿Es el usuario actual una de las profesoras de este grupo?
create or replace function public.teaches_group(p_group uuid)
returns boolean language sql security definer stable set search_path = '' as $$
  select exists (
    select 1 from public.group_teachers
    where group_id = p_group and teacher_id = (select auth.uid())
  );
$$;

-- ¿Es el usuario actual una de las profesoras del grupo de este alumno?
-- (role = 'student': solo da acceso a alumnos, nunca a otras cuentas)
create or replace function public.is_teacher_of(p_student uuid)
returns boolean language sql security definer stable set search_path = '' as $$
  select exists (
    select 1 from public.profiles s
    join public.group_teachers gt on gt.group_id = s.group_id
    where s.id = p_student and s.role = 'student' and gt.teacher_id = (select auth.uid())
  );
$$;

-- ¿Es esta persona una de las profesoras del usuario actual?
create or replace function public.is_my_teacher(p_teacher uuid)
returns boolean language sql security definer stable set search_path = '' as $$
  select exists (
    select 1 from public.profiles me
    join public.group_teachers gt on gt.group_id = me.group_id
    where me.id = (select auth.uid()) and gt.teacher_id = p_teacher
  );
$$;

-- ¿Comparte esta profesora algún grupo con el usuario actual (también profesora)?
create or replace function public.is_co_teacher(p_teacher uuid)
returns boolean language sql security definer stable set search_path = '' as $$
  select exists (
    select 1 from public.group_teachers mine
    join public.group_teachers other on other.group_id = mine.group_id
    where mine.teacher_id = (select auth.uid()) and other.teacher_id = p_teacher
  );
$$;

create or replace function public.my_group_id()
returns uuid language sql security definer stable set search_path = '' as $$
  select group_id from public.profiles where id = (select auth.uid());
$$;

-- Solo una profesora (o el admin) puede llevar un grupo
drop trigger  if exists groups_check_teacher on public.groups;
drop function if exists public.groups_check_teacher();

create or replace function public.group_teachers_check()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if not exists (
    select 1 from public.profiles where id = new.teacher_id and role in ('teacher', 'admin')
  ) then
    raise exception 'Solo una teacher puede llevar un grupo.';
  end if;
  return new;
end $$;

drop trigger if exists group_teachers_check on public.group_teachers;
create trigger group_teachers_check
  before insert or update on public.group_teachers
  for each row execute function public.group_teachers_check();


-- ────────────────────────────────────────────────────────────
-- 6. RLS
-- ────────────────────────────────────────────────────────────
alter table public.profiles enable row level security;
alter table public.results  enable row level security;
alter table public.groups   enable row level security;
alter table public.group_teachers enable row level security;
alter table public.writings enable row level security;

-- PROFILES -------------------------------------------------------
create policy "profiles_select" on public.profiles
  for select to authenticated
  using (
    id = (select auth.uid())
    or (select public.is_admin())
    or public.is_teacher_of(id)
    or public.is_my_teacher(id)
    or public.is_co_teacher(id)
  );

-- El admin puede cambiar perfiles (p. ej. asignar grupo a un alumno).
-- Crear y borrar perfiles sigue siendo cosa de la Edge Function.
create policy "profiles_update_admin" on public.profiles
  for update to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

-- GROUPS ---------------------------------------------------------
create policy "groups_select" on public.groups
  for select to authenticated
  using (
    (select public.is_admin())
    or public.teaches_group(id)
    or id = (select public.my_group_id())
  );

create policy "groups_insert_admin" on public.groups
  for insert to authenticated with check ((select public.is_admin()));

create policy "groups_update_admin" on public.groups
  for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

create policy "groups_delete_admin" on public.groups
  for delete to authenticated using ((select public.is_admin()));

-- GROUP_TEACHERS --------------------------------------------------
create policy "group_teachers_select" on public.group_teachers
  for select to authenticated
  using (
    (select public.is_admin())
    or public.teaches_group(group_id)
    or group_id = (select public.my_group_id())
  );

create policy "group_teachers_insert_admin" on public.group_teachers
  for insert to authenticated with check ((select public.is_admin()));

create policy "group_teachers_delete_admin" on public.group_teachers
  for delete to authenticated using ((select public.is_admin()));

-- RESULTS --------------------------------------------------------
create policy "results_select" on public.results
  for select to authenticated
  using (
    user_id = (select auth.uid())
    or (select public.is_admin())
    or public.is_teacher_of(user_id)
  );

create policy "results_insert_own" on public.results
  for insert to authenticated
  with check (user_id = (select auth.uid()));

-- WRITINGS -------------------------------------------------------
-- Solo lectura desde el navegador. Escribir: submit_writing / review_writing.
create policy "writings_select" on public.writings
  for select to authenticated
  using (
    student_id = (select auth.uid())
    or (select public.is_admin())
    or public.is_teacher_of(student_id)
  );

revoke insert, update, delete on public.writings from anon, authenticated;
revoke insert, delete         on public.profiles from anon, authenticated;
revoke all                    on public.groups   from anon;
revoke all                    on public.group_teachers from anon;
revoke all                    on public.writings from anon;

-- Permisos de tabla. Este proyecto NO da permisos automáticamente a las
-- tablas nuevas, así que se dan aquí. Qué filas ve o cambia cada uno lo
-- siguen decidiendo las políticas RLS de arriba.
grant usage on schema public to authenticated, service_role;
grant select, update                 on public.profiles to authenticated;
grant select, insert                 on public.results  to authenticated;
grant select, insert, update, delete on public.groups   to authenticated;
grant select, insert, delete         on public.group_teachers to authenticated;
grant select                         on public.writings to authenticated;
grant all on public.profiles, public.results, public.groups, public.group_teachers, public.writings to service_role;  -- Edge Function
grant execute on function public.is_admin(), public.is_teacher_of(uuid),
                          public.is_my_teacher(uuid), public.is_co_teacher(uuid),
                          public.teaches_group(uuid), public.my_group_id() to authenticated;


-- ────────────────────────────────────────────────────────────
-- 7. FUNCIONES DE WRITING (las llama la web con supabase.rpc)
-- ────────────────────────────────────────────────────────────

-- El alumno envía un writing. Nivel y número de palabras los pone el servidor.
create or replace function public.submit_writing(
  p_task_type    text,
  p_prompt_id    text,
  p_prompt_title text,
  p_prompt_text  text,
  p_content      text
)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  v_uid     uuid := auth.uid();
  v_level   text;
  v_content text := btrim(coalesce(p_content, ''));
  v_id      uuid;
begin
  select level into v_level from public.profiles where id = v_uid and role = 'student';
  if v_level is null then
    raise exception 'Solo los alumnos pueden enviar writings.';
  end if;
  if v_content = '' then
    raise exception 'El texto está vacío.';
  end if;
  if char_length(v_content) > 20000 then
    raise exception 'El texto es demasiado largo.';
  end if;

  insert into public.writings
    (student_id, level, task_type, prompt_id, prompt_title, prompt_text, content, word_count)
  values (
    v_uid, v_level,
    left(coalesce(p_task_type, ''), 60),
    left(p_prompt_id, 80),
    left(coalesce(p_prompt_title, ''), 200),
    left(coalesce(p_prompt_text, ''), 5000),
    v_content,
    coalesce(array_length(regexp_split_to_array(v_content, '\s+'), 1), 0)
  )
  returning id into v_id;

  return v_id;
end $$;

-- Marcas sobre el texto del alumno (subrayados en rojo/verde con nota).
-- Cada marca: { start, end, type: 'error'|'good', category, correction, note }
-- start/end = posiciones dentro de "content" (el texto no cambia tras enviarse).
alter table public.writings
  add column if not exists annotations jsonb not null default '[]'::jsonb;

-- La versión anterior (sin marcas) tenía otros parámetros: se quita
drop function if exists public.review_writing(uuid, text, integer, integer, integer, integer);

-- La profesora (o el admin) corrige un writing: feedback + rúbrica 0-5
-- + marcas sobre el texto. Se puede volver a llamar para editar la corrección.
create or replace function public.review_writing(
  p_writing_id          uuid,
  p_feedback            text,
  p_score_content       integer,
  p_score_communicative integer,
  p_score_organisation  integer,
  p_score_language      integer,
  p_annotations         jsonb default '[]'::jsonb
)
returns void language plpgsql security definer set search_path = '' as $$
declare
  v_student uuid;
  v_len     integer;
  v_ann     jsonb := coalesce(p_annotations, '[]'::jsonb);
begin
  select student_id, char_length(content) into v_student, v_len
    from public.writings where id = p_writing_id;
  if v_student is null then
    raise exception 'Writing no encontrado.';
  end if;
  if not (public.is_admin() or public.is_teacher_of(v_student)) then
    raise exception 'No puedes corregir este writing.';
  end if;
  if btrim(coalesce(p_feedback, '')) = '' then
    raise exception 'Escribe el feedback antes de guardar.';
  end if;

  -- Validar las marcas (la web cuenta posiciones en UTF-16: margen ×2 por emojis)
  if jsonb_typeof(v_ann) <> 'array' or jsonb_array_length(v_ann) > 500 then
    raise exception 'Marcas no válidas.';
  end if;
  if exists (
    select 1 from jsonb_array_elements(v_ann) a
    where jsonb_typeof(a) <> 'object'
       or jsonb_typeof(a->'start') is distinct from 'number'
       or jsonb_typeof(a->'end')   is distinct from 'number'
       or (a->>'start')::numeric < 0
       or (a->>'start')::numeric >= (a->>'end')::numeric
       or (a->>'end')::numeric > v_len * 2
       or coalesce(a->>'type', '') not in ('error', 'good')
       or char_length(coalesce(a->>'category', ''))   > 40
       or char_length(coalesce(a->>'correction', '')) > 500
       or char_length(coalesce(a->>'note', ''))       > 1000
  ) then
    raise exception 'Marcas no válidas.';
  end if;

  update public.writings set
    annotations         = v_ann,
    feedback            = btrim(p_feedback),
    score_content       = p_score_content,
    score_communicative = p_score_communicative,
    score_organisation  = p_score_organisation,
    score_language      = p_score_language,
    status              = 'reviewed',
    reviewed_by         = auth.uid(),
    reviewed_at         = now()
  where id = p_writing_id;
end $$;

-- ────────────────────────────────────────────────────────────
-- 8. ÚLTIMO ACCESO
-- La web la llama al abrirse y al navegar. Como mucho escribe una vez
-- cada 5 minutos por usuario, para no cargar la base de datos.
-- (auth.users.last_sign_in_at no sirve: solo cambia al escribir la
-- contraseña, no cuando el alumno entra con la sesión guardada.)
-- ────────────────────────────────────────────────────────────
create or replace function public.touch_last_seen()
returns void language sql security definer set search_path = '' as $$
  update public.profiles
     set last_seen_at = now()
   where id = (select auth.uid())
     and (last_seen_at is null or last_seen_at < now() - interval '5 minutes');
$$;

-- Primera vez: partir del último login que ya conoce Supabase
update public.profiles p
   set last_seen_at = u.last_sign_in_at
  from auth.users u
 where u.id = p.id and p.last_seen_at is null and u.last_sign_in_at is not null;

revoke execute on function public.touch_last_seen() from public, anon;
grant  execute on function public.touch_last_seen() to authenticated;

-- Permisos de ejecución: solo usuarios con sesión
revoke execute on function public.submit_writing(text, text, text, text, text)                       from public, anon;
revoke execute on function public.review_writing(uuid, text, integer, integer, integer, integer, jsonb) from public, anon;
grant  execute on function public.submit_writing(text, text, text, text, text)                       to authenticated;
grant  execute on function public.review_writing(uuid, text, integer, integer, integer, integer, jsonb) to authenticated;

-- Que la API de Supabase vea ya las tablas y funciones nuevas
notify pgrst, 'reload schema';
