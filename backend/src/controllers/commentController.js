import * as commentService from '../services/commentService.js';

export async function list(req, res) {
  res.json(await commentService.listComments(req.task.id));
}

export async function create(req, res) {
  const comment = await commentService.addComment(req.task.id, req.user.id, req.body.body);
  res.status(201).json(comment);
}

export async function remove(req, res) {
  await commentService.deleteComment({
    taskId: req.task.id,
    commentId: req.params.commentId,
    userId: req.user.id,
    role: req.role,
  });
  res.json({ message: 'Komentar je obrisan' });
}
