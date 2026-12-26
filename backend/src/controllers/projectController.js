import * as projectService from '../services/projectService.js';

export async function list(req, res) {
  res.json(await projectService.listProjects(req.user.id));
}

export async function create(req, res) {
  res.status(201).json(await projectService.createProject(req.user.id, req.body));
}

export async function join(req, res) {
  res.status(201).json(await projectService.joinProject(req.user.id, req.body.code));
}

export async function show(req, res) {
  res.json(await projectService.getProject(req.params.projectId, req.role));
}

export async function replace(req, res) {
  res.json(await projectService.updateProject(req.params.projectId, req.body));
}

export async function remove(req, res) {
  await projectService.deleteProject(req.params.projectId);
  res.json({ message: 'Projekat je obrisan' });
}

export async function removeMember(req, res) {
  await projectService.removeMember({
    projectId: req.params.projectId,
    memberId: req.params.memberId,
    requesterId: req.user.id,
    requesterRole: req.role,
  });
  res.json({ message: 'Član je uklonjen' });
}
