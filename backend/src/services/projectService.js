import { db } from '../config/supabase.js';
import { badRequest, conflict, forbidden, notFound } from '../utils/httpError.js';
import { generateJoinCode } from '../utils/joinCode.js';
import { run } from '../utils/query.js';

const UNIQUE_VIOLATION = '23505';

function countByStatus(tasks) {
  const counts = { todo: 0, doing: 0, done: 0 };
  for (const task of tasks) counts[task.status] += 1;
  return counts;
}

export async function getRole(projectId, userId) {
  const membership = await run(
    db
      .from('memberships')
      .select('role')
      .eq('project_id', projectId)
      .eq('user_id', userId)
      .maybeSingle()
  );
  if (membership) return membership.role;

  const project = await run(
    db.from('projects').select('id').eq('id', projectId).maybeSingle()
  );
  throw project ? forbidden('Nisi član ovog projekta') : notFound('Projekat ne postoji');
}

export async function listProjects(userId) {
  const rows = await run(
    db
      .from('memberships')
      .select('role, project:projects(id, title, description, deadline, created_at, tasks(status))')
      .eq('user_id', userId)
      .order('joined_at', { ascending: false })
  );
  return rows.map(({ role, project: { tasks, ...project } }) => ({
    ...project,
    role,
    counts: countByStatus(tasks),
  }));
}

export async function getProject(projectId, role) {
  const { tasks, memberships, ...project } = await run(
    db
      .from('projects')
      .select('*, tasks(status), memberships(role, user:users(id, full_name, email))')
      .eq('id', projectId)
      .single()
  );
  return {
    ...project,
    role,
    counts: countByStatus(tasks),
    members: memberships.map((item) => ({ ...item.user, role: item.role })),
  };
}

export async function createProject(ownerId, { title, description, deadline }) {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const { data: id, error } = await db.rpc('create_project', {
      p_owner: ownerId,
      p_title: title,
      p_description: description,
      p_deadline: deadline,
      p_code: generateJoinCode(),
    });
    if (!error) return getProject(id, 'owner');
    if (error.code !== UNIQUE_VIOLATION) throw error;
  }
  throw new Error('Nije pronađen slobodan kod za projekat');
}

export async function updateProject(projectId, changes) {
  await run(db.from('projects').update(changes).eq('id', projectId));
  return getProject(projectId, 'owner');
}

export async function deleteProject(projectId) {
  await run(db.from('projects').delete().eq('id', projectId));
}

export async function joinProject(userId, code) {
  const project = await run(
    db.from('projects').select('id').eq('join_code', code).maybeSingle()
  );
  if (!project) throw notFound('Nema projekta sa tim kodom');

  const { error } = await db
    .from('memberships')
    .insert({ project_id: project.id, user_id: userId });
  if (error?.code === UNIQUE_VIOLATION) throw conflict('Već si član ovog projekta');
  if (error) throw error;
  return getProject(project.id, 'member');
}

export async function removeMember({ projectId, memberId, requesterId, requesterRole }) {
  const isSelf = memberId === requesterId;
  if (!isSelf && requesterRole !== 'owner') {
    throw forbidden('Samo vlasnik može da ukloni drugog člana');
  }
  if (isSelf && requesterRole === 'owner') {
    throw badRequest('Vlasnik ne može da napusti projekat, može samo da ga obriše');
  }

  const removed = await run(
    db
      .from('memberships')
      .delete()
      .eq('project_id', projectId)
      .eq('user_id', memberId)
      .select('user_id')
  );
  if (removed.length === 0) throw notFound('Taj korisnik nije član projekta');
}
