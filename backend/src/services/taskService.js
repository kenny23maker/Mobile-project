import { db } from '../config/supabase.js';
import { badRequest, notFound } from '../utils/httpError.js';
import { run } from '../utils/query.js';

const FOREIGN_KEY_VIOLATION = '23503';
const TASK_FIELDS =
  '*, project:projects(id, title), assignee:users!tasks_assignee_user_fk(id, full_name)';

async function save(query) {
  const { data, error } = await query.select(TASK_FIELDS).single();
  if (error?.code === FOREIGN_KEY_VIOLATION) {
    throw badRequest('Zadatak možeš da dodeliš samo članu projekta');
  }
  if (error) throw error;
  return data;
}

export async function findTask(taskId) {
  const task = await run(
    db.from('tasks').select(TASK_FIELDS).eq('id', taskId).maybeSingle()
  );
  if (!task) throw notFound('Zadatak ne postoji');
  return task;
}

export async function listProjectTasks(projectId, { status }) {
  let query = db.from('tasks').select(TASK_FIELDS).eq('project_id', projectId);
  if (status) query = query.eq('status', status);

  return run(
    query
      .order('priority', { ascending: false })
      .order('due_date', { ascending: true, nullsFirst: false })
      .order('created_at')
  );
}

export async function listAssignedTasks(userId) {
  return run(
    db
      .from('tasks')
      .select(TASK_FIELDS)
      .eq('assignee_id', userId)
      .neq('status', 'done')
      .order('due_date', { ascending: true, nullsFirst: false })
      .order('priority', { ascending: false })
  );
}

export async function createTask(projectId, authorId, values) {
  return save(
    db.from('tasks').insert({ ...values, project_id: projectId, created_by: authorId })
  );
}

export async function updateTask(taskId, values) {
  return save(db.from('tasks').update(values).eq('id', taskId));
}

export async function deleteTask(taskId) {
  await run(db.from('tasks').delete().eq('id', taskId));
}
