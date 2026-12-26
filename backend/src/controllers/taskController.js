import * as taskService from '../services/taskService.js';

export async function listForProject(req, res) {
  res.json(await taskService.listProjectTasks(req.params.projectId, req.filter));
}

export async function listAssigned(req, res) {
  res.json(await taskService.listAssignedTasks(req.user.id));
}

export async function create(req, res) {
  const task = await taskService.createTask(req.params.projectId, req.user.id, req.body);
  res.status(201).json(task);
}

export function show(req, res) {
  res.json(req.task);
}

export async function replace(req, res) {
  res.json(await taskService.updateTask(req.task.id, req.body));
}

export async function changeStatus(req, res) {
  res.json(await taskService.updateTask(req.task.id, { status: req.body.status }));
}

export async function remove(req, res) {
  await taskService.deleteTask(req.task.id);
  res.json({ message: 'Zadatak je obrisan' });
}
