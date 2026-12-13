// ════════════════════════════════════════════════════════════
// VISTAS DE GESTIÓN
//   · Grupos: teacher → sus grupos y alumnos · admin → crear/editar/borrar
//   · Usuarios (solo admin): alumnos y teachers
// ════════════════════════════════════════════════════════════
import { createUser, getAllProfiles, deleteUser, setStudentGroup, getRecentActivity } from '../auth.js';
import { getGroups, createGroup, addGroupTeacher, removeGroupTeacher, deleteGroup } from '../groups.js';
import { navigate } from '../router.js';
import { showToast, escapeHtml, lastSeenBadge } from '../ui.js';

const ACTIVITY_DAYS = 7;

let currentUser = null;
export function setAdminUser(user) { currentUser = user; }

const ROLE_BADGE = {
  admin:   '<span class="badge badge-admin">Admin</span>',
  teacher: '<span class="badge badge-teacher">Teacher</span>',
  student: '<span class="badge badge-student">Alumno</span>',
};

function groupOptions(groups, selectedId, emptyLabel = 'Sin grupo') {
  return `<option value="">${emptyLabel}</option>` + groups.map(g =>
    `<option value="${escapeHtml(g.id)}" ${g.id === selectedId ? 'selected' : ''}>${escapeHtml(g.name)}</option>`
  ).join('');
}

// Admin: teachers del grupo (con × para quitarlas) y desplegable para añadir más
function teacherEditorHtml(group, teachers, byId) {
  const current   = group.teacher_ids.map(id => byId.get(id)).filter(Boolean);
  const available = teachers.filter(t => !group.teacher_ids.includes(t.id));
  return `
    <div class="form-field" style="margin-bottom:var(--space-3)">
      <div class="form-label">Teachers (${current.length})</div>
      ${current.length ? `<div class="teacher-chips">${current.map(t => `
        <span class="teacher-chip">${escapeHtml(t.full_name)}
          <button type="button" data-action="remove-teacher" data-teacher-id="${escapeHtml(t.id)}" aria-label="Quitar a ${escapeHtml(t.full_name)} del grupo" title="Quitar del grupo">×</button>
        </span>`).join('')}</div>` : ''}
      ${available.length ? `<select class="form-select" data-action="add-teacher" aria-label="Añadir teacher a ${escapeHtml(group.name)}">
        <option value="">${current.length ? '+ Añadir otra teacher…' : '+ Añadir teacher…'}</option>
        ${available.map(t => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.full_name)}</option>`).join('')}
      </select>` : ''}
    </div>`;
}

// Casillas de teachers del formulario "Crear grupo" (conserva las marcadas)
function renderNewGroupTeachers(teachers) {
  const box     = document.getElementById('new-group-teachers');
  const checked = new Set([...box.querySelectorAll('input:checked')].map(i => i.value));
  box.innerHTML = teachers.length
    ? teachers.map(t => `<label class="check-pill"><input type="checkbox" value="${escapeHtml(t.id)}" ${checked.has(t.id) ? 'checked' : ''}> ${escapeHtml(t.full_name)}</label>`).join('')
    : '<span class="muted">Todavía no hay teachers. Créalas en Gestión de usuarios.</span>';
}

// ════════════════════════════════════════════════════════════
// GRUPOS
// ════════════════════════════════════════════════════════════
export async function renderGroups() {
  const content = document.getElementById('grupos-content');
  const isAdmin = currentUser.role === 'admin';
  document.getElementById('grupos-subtitle').textContent = isAdmin
    ? 'Crea grupos y asígnales una o varias teachers. Los alumnos se asignan en Gestión de usuarios.'
    : 'Tus grupos y sus alumnos';
  content.innerHTML = '<p style="color:var(--color-text-muted)">Cargando...</p>';

  try {
    const [groups, profiles, activity] = await Promise.all([getGroups(), getAllProfiles(), getRecentActivity(ACTIVITY_DAYS)]);
    const teachers = profiles.filter(p => p.role === 'teacher' || p.role === 'admin');
    const byId     = new Map(profiles.map(p => [p.id, p]));

    if (isAdmin) {
      renderNewGroupTeachers(teachers.filter(t => t.role === 'teacher'));
    }

    if (groups.length === 0) {
      content.innerHTML = `<div class="card empty-state">${isAdmin
        ? 'Todavía no hay grupos. Crea el primero arriba.'
        : 'Todavía no tienes grupos asignados. Pídeselo a la administración.'}</div>`;
      return;
    }

    content.innerHTML = `<div class="group-grid">${groups.map(g => {
      const students = profiles.filter(p => p.role === 'student' && p.group_id === g.id);
      const names    = g.teacher_ids.map(id => byId.get(id)?.full_name).filter(Boolean);
      return `
        <div class="card" data-group-id="${escapeHtml(g.id)}">
          <div class="group-card-head">
            <div class="card-title" style="margin:0">${escapeHtml(g.name)}</div>
            ${g.level ? `<span class="badge badge-level">${escapeHtml(g.level)}</span>` : ''}
          </div>
          ${isAdmin
            ? teacherEditorHtml(g, teachers, byId)
            : `<div class="group-teacher">👩‍🏫 ${escapeHtml(names.join(', ') || 'Sin teacher')}</div>`}
          <div class="form-label" style="margin-bottom:var(--space-2)">Alumnos (${students.length})</div>
          ${students.length
            ? `<table class="group-students">
                 <thead><tr><th>Alumno</th><th>Último acceso</th><th title="Ejercicios hechos en los últimos ${ACTIVITY_DAYS} días">Ejerc. ${ACTIVITY_DAYS}d</th></tr></thead>
                 <tbody>${students.map(s => `
                   <tr class="row-link" data-student-id="${escapeHtml(s.id)}" title="Ver progreso de ${escapeHtml(s.full_name)}">
                     <td>${escapeHtml(s.full_name)}<div class="group-username">${escapeHtml(s.username)}</div></td>
                     <td>${lastSeenBadge(s.last_seen_at)}</td>
                     <td class="num">${activity.get(s.id) || 0}</td>
                   </tr>`).join('')}
                 </tbody>
               </table>`
            : '<p style="font-size:var(--text-sm);color:var(--color-text-faint)">Sin alumnos todavía.</p>'}
          <div class="group-actions">
            <button class="btn btn-primary btn-sm" data-action="progress">Ver progreso</button>
            <button class="btn btn-ghost btn-sm" data-action="writings">Ver writings</button>
            ${isAdmin ? '<button class="btn btn-danger btn-sm" data-action="delete">Eliminar grupo</button>' : ''}
          </div>
        </div>`;
    }).join('')}</div>`;
  } catch (err) {
    content.innerHTML = `<div class="alert alert-error visible">${escapeHtml(err.message)}</div>`;
  }
}

const groupsContent = document.getElementById('grupos-content');

groupsContent?.addEventListener('click', async (e) => {
  const studentRow = e.target.closest('tr[data-student-id]');
  if (studentRow) { navigate('alumno', { id: studentRow.dataset.studentId, from: 'grupos' }); return; }

  const btn  = e.target.closest('button[data-action]');
  const card = e.target.closest('[data-group-id]');
  if (!btn || !card) return;
  const groupId = card.dataset.groupId;

  if (btn.dataset.action === 'progress') navigate('progreso', { groupId });
  if (btn.dataset.action === 'writings') {
    navigate('writings', { groupId });
  }
  if (btn.dataset.action === 'remove-teacher') {
    btn.disabled = true;
    try {
      await removeGroupTeacher(groupId, btn.dataset.teacherId);
      showToast('Teacher quitada del grupo');
    } catch (err) { showToast(err.message, 'error'); }
    renderGroups();
  }
  if (btn.dataset.action === 'delete') {
    const name = card.querySelector('.card-title').textContent;
    if (!confirm(`¿Eliminar el grupo "${name}"? Los alumnos no se borran: se quedan sin grupo.`)) return;
    try {
      await deleteGroup(groupId);
      showToast('Grupo eliminado');
      renderGroups();
    } catch (err) { showToast(err.message, 'error'); }
  }
});

groupsContent?.addEventListener('change', async (e) => {
  const select = e.target.closest('select[data-action="add-teacher"]');
  if (!select?.value) return;
  select.disabled = true;
  try {
    await addGroupTeacher(select.closest('[data-group-id]').dataset.groupId, select.value);
    showToast('Teacher añadida al grupo');
  } catch (err) { showToast(err.message, 'error'); }
  renderGroups();
});

document.getElementById('add-group-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = e.target.querySelector('button[type=submit]');
  btn.disabled = true;
  try {
    await createGroup({
      name:      document.getElementById('new-group-name').value,
      level:     document.getElementById('new-group-level').value,
      teacherIds: [...document.querySelectorAll('#new-group-teachers input:checked')].map(i => i.value),
    });
    showToast('Grupo creado');
    e.target.reset();
    renderGroups();
  } catch (err) {
    showToast(err.message, 'error');
    renderGroups();   // por si el grupo sí llegó a crearse
  } finally {
    btn.disabled = false;
  }
});

// ════════════════════════════════════════════════════════════
// USUARIOS (solo admin)
// ════════════════════════════════════════════════════════════
const ROLE_ORDER = { admin: 0, teacher: 1, student: 2 };

// Filtro de la lista: '' = todos · los dos de abajo · o el id de un grupo
const FILTER_TEACHERS = 'teachers';
const FILTER_NO_GROUP = 'sin-grupo';

const usersFilter = document.getElementById('users-filter');
let usersData = { profiles: [], groups: [] };

export async function renderUsers() {
  const tbody = document.getElementById('students-tbody');
  if (!tbody) return;

  try {
    const [profiles, groups] = await Promise.all([getAllProfiles(), getGroups()]);
    profiles.sort((a, b) => (ROLE_ORDER[a.role] - ROLE_ORDER[b.role]) || a.full_name.localeCompare(b.full_name, 'es'));
    usersData = { profiles, groups };

    // Rellenar los desplegables sin perder lo que ya estaba elegido
    const newGroup = document.getElementById('new-group');
    newGroup.innerHTML = groupOptions(groups, newGroup.value);
    syncRoleFields();

    const filter = usersFilter.value;
    usersFilter.innerHTML = `
      <option value="">Todos los usuarios</option>
      <option value="${FILTER_TEACHERS}">Solo teachers</option>
      <option value="${FILTER_NO_GROUP}">Alumnos sin grupo</option>
      ${groups.length ? `<optgroup label="Grupos">${groups.map(g =>
        `<option value="${escapeHtml(g.id)}">${escapeHtml(g.name)}</option>`).join('')}</optgroup>` : ''}`;
    setUsersFilter(filter);
  } catch (err) {
    // El error se queda visible en la tabla (antes solo salía 3 s abajo
    // y la tabla se quedaba en "Cargando...")
    tbody.innerHTML = `<tr><td colspan="7"><div class="alert alert-error visible">
      No se han podido cargar los usuarios: ${escapeHtml(err.message)}</div></td></tr>`;
  }
}

function setUsersFilter(value) {
  usersFilter.value = value;
  if (usersFilter.selectedIndex === -1) usersFilter.value = '';   // p. ej. un grupo ya eliminado
  paintUsers();
}

// Un grupo muestra a sus alumnos y también a sus teachers
function matchesFilter(p, filter, groups) {
  if (!filter) return true;
  if (filter === FILTER_TEACHERS) return p.role === 'teacher';
  if (filter === FILTER_NO_GROUP) return p.role === 'student' && !p.group_id;
  return p.role === 'student'
    ? p.group_id === filter
    : !!groups.find(g => g.id === filter)?.teacher_ids.includes(p.id);
}

function paintUsers() {
  const { profiles, groups } = usersData;
  const filter   = usersFilter.value;
  const visible  = profiles.filter(p => matchesFilter(p, filter, groups));
  const students = visible.filter(p => p.role === 'student').length;

  document.getElementById('users-count').textContent =
    `${students} ${students === 1 ? 'alumno' : 'alumnos'} · ${visible.length} ${visible.length === 1 ? 'usuario' : 'usuarios'} en la lista`;

  if (!visible.length) {
    const text = filter === FILTER_TEACHERS ? 'Todavía no hay teachers.'
               : filter === FILTER_NO_GROUP ? 'Todos los alumnos tienen grupo.'
               : filter ? 'Este grupo todavía está vacío. Los alumnos que crees en él aparecerán aquí.'
               : 'Todavía no hay usuarios.';
    usersTbody.innerHTML = `<tr><td colspan="7" class="muted" style="text-align:center;padding:2rem">${text}</td></tr>`;
    return;
  }

  const teacherGroups = (id) => groups.filter(g => g.teacher_ids.includes(id)).map(g => g.name).join(', ');

  usersTbody.innerHTML = visible.map(p => `
      <tr data-user-id="${escapeHtml(p.id)}" data-user-name="${escapeHtml(p.full_name)}">
        <td><code>${escapeHtml(p.username)}</code></td>
        <td>${escapeHtml(p.full_name)}</td>
        <td>${ROLE_BADGE[p.role] || escapeHtml(p.role)}</td>
        <td>${p.level ? `<span class="badge badge-level">${escapeHtml(p.level)}</span>` : '—'}</td>
        <td>${lastSeenBadge(p.last_seen_at)}</td>
        <td>${p.role === 'student'
          ? `<select class="form-select" data-action="set-group" aria-label="Grupo de ${escapeHtml(p.full_name)}">${groupOptions(groups, p.group_id)}</select>`
          : escapeHtml(teacherGroups(p.id)) || '—'}</td>
        <td>${p.id !== currentUser.id
          ? '<button class="btn btn-danger btn-sm" data-action="delete">Eliminar</button>'
          : '<span style="font-size:0.75rem;color:#aaa">Tú</span>'}</td>
      </tr>`).join('');
}

const usersTbody = document.getElementById('students-tbody');

usersFilter?.addEventListener('change', paintUsers);

usersTbody?.addEventListener('click', async (e) => {
  const btn = e.target.closest('button[data-action="delete"]');
  if (!btn) return;
  const row = btn.closest('tr');
  if (!confirm(`¿Eliminar a ${row.dataset.userName}? Se borrarán también sus resultados y writings. No se puede deshacer.`)) return;
  try {
    await deleteUser(row.dataset.userId);
    showToast('Usuario eliminado');
    renderUsers();
  } catch (err) {
    showToast(err.message, 'error');
  }
});

usersTbody?.addEventListener('change', async (e) => {
  const select = e.target.closest('select[data-action="set-group"]');
  if (!select) return;
  try {
    const userId = select.closest('tr').dataset.userId;
    await setStudentGroup(userId, select.value);
    showToast('Grupo actualizado');
    const profile = usersData.profiles.find(p => p.id === userId);
    if (profile) profile.group_id = select.value || null;
    paintUsers();   // si la lista está filtrada, el alumno pasa a su grupo nuevo
  } catch (err) {
    showToast(err.message, 'error');
    renderUsers();
  }
});

// Alumno → nivel y grupo; teacher → no.
// Se sincroniza siempre con lo que marca el desplegable (también si el
// navegador lo restaura solo al recargar o al volver atrás).
const roleSelect = document.getElementById('new-role');
function syncRoleFields() {
  if (!roleSelect) return;
  const isStudent = roleSelect.value === 'student';
  const fields = document.getElementById('new-student-fields');
  fields.hidden = !isStudent;
  fields.style.display = isStudent ? '' : 'none';   // por si la hoja de estilos está en caché
  fields.querySelectorAll('select').forEach(s => { s.disabled = !isStudent; });
}
roleSelect?.addEventListener('change', () => { syncRoleFields(); showWhatIsBeingCreated(); });
document.getElementById('new-group')?.addEventListener('change', showWhatIsBeingCreated);

// La lista de abajo enseña lo que se está creando: el grupo elegido para el
// alumno, o las teachers. (El filtro se puede cambiar a mano después.)
function showWhatIsBeingCreated() {
  setUsersFilter(roleSelect.value === 'teacher' ? FILTER_TEACHERS : document.getElementById('new-group').value);
}
window.addEventListener('pageshow', syncRoleFields);
syncRoleFields();

document.getElementById('add-student-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = e.target.querySelector('button[type=submit]');
  btn.disabled    = true;
  btn.textContent = 'Guardando...';

  const role      = roleSelect.value;
  const isStudent = role === 'student';
  try {
    await createUser({
      role,
      username: document.getElementById('new-username').value,
      fullName: document.getElementById('new-name').value,
      password: document.getElementById('new-password').value,
      // Nivel y grupo solo se envían para alumnos
      level:    isStudent ? document.getElementById('new-level').value : null,
      groupId:  isStudent ? (document.getElementById('new-group').value || null) : null,
    });
    showToast(role === 'teacher' ? 'Teacher añadida correctamente' : 'Alumno añadido correctamente');
    // Vaciar solo los datos de la persona: rol, nivel y grupo se mantienen,
    // para poder crear seguidos a todos los alumnos de un grupo
    ['new-username', 'new-name', 'new-password'].forEach(id => { document.getElementById(id).value = ''; });
    document.getElementById('new-username').focus();
    showWhatIsBeingCreated();
    renderUsers();
  } catch (err) {
    showToast(err.message, 'error');
  } finally {
    btn.disabled    = false;
    btn.textContent = 'Añadir usuario';
  }
});
