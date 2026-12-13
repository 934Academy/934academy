// ════════════════════════════════════════════════════════════
// GRUPOS — la RLS decide qué ve cada uno:
//   admin → todos · profesora → los suyos · alumno → el suyo
// ════════════════════════════════════════════════════════════
import { supabase } from './supabase.js';

// Cada grupo lleva teacher_ids: los ids de sus teachers (puede haber varias)
export async function getGroups() {
  const { data, error } = await supabase
    .from('groups')
    .select('id, name, level, group_teachers(teacher_id)')
    .order('name');
  if (error) throw new Error(error.message);
  return data.map(({ group_teachers, ...g }) => ({
    ...g,
    teacher_ids: (group_teachers || []).map(t => t.teacher_id),
  }));
}

// Solo admin
export async function createGroup({ name, level, teacherIds = [] }) {
  const { data, error } = await supabase
    .from('groups')
    .insert({ name: name.trim(), level: level || null })
    .select('id')
    .single();
  if (error) throw new Error(error.message);
  if (!teacherIds.length) return;

  const { error: teachersError } = await supabase
    .from('group_teachers')
    .insert(teacherIds.map(id => ({ group_id: data.id, teacher_id: id })));
  if (teachersError) throw new Error(`El grupo se ha creado, pero sin teachers: ${teachersError.message}`);
}

// Solo admin
export async function addGroupTeacher(groupId, teacherId) {
  const { error } = await supabase
    .from('group_teachers')
    .insert({ group_id: groupId, teacher_id: teacherId });
  if (error && error.code !== '23505') throw new Error(error.message);  // 23505 = ya estaba en el grupo
}

// Solo admin
export async function removeGroupTeacher(groupId, teacherId) {
  const { error } = await supabase
    .from('group_teachers')
    .delete()
    .eq('group_id', groupId)
    .eq('teacher_id', teacherId);
  if (error) throw new Error(error.message);
}

// Solo admin. Los alumnos del grupo se quedan sin grupo (no se borran).
export async function deleteGroup(groupId) {
  const { error } = await supabase.from('groups').delete().eq('id', groupId);
  if (error) throw new Error(error.message);
}
