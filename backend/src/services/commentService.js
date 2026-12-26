import { db } from '../config/supabase.js';
import { forbidden, notFound } from '../utils/httpError.js';
import { run } from '../utils/query.js';

const COMMENT_FIELDS = 'id, body, created_at, author:users(id, full_name)';

export async function listComments(taskId) {
  return run(
    db.from('comments').select(COMMENT_FIELDS).eq('task_id', taskId).order('created_at')
  );
}

export async function addComment(taskId, authorId, body) {
  return run(
    db
      .from('comments')
      .insert({ task_id: taskId, author_id: authorId, body })
      .select(COMMENT_FIELDS)
      .single()
  );
}

export async function deleteComment({ taskId, commentId, userId, role }) {
  const comment = await run(
    db
      .from('comments')
      .select('author_id')
      .eq('id', commentId)
      .eq('task_id', taskId)
      .maybeSingle()
  );
  if (!comment) throw notFound('Komentar ne postoji');
  if (comment.author_id !== userId && role !== 'owner') {
    throw forbidden('Možeš da obrišeš samo svoj komentar');
  }
  await run(db.from('comments').delete().eq('id', commentId));
}
