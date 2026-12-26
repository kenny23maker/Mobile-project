import * as projectService from '../services/projectService.js';
import * as taskService from '../services/taskService.js';
import { forbidden } from '../utils/httpError.js';

export async function projectMember(req, res, next) {
  req.role = await projectService.getRole(req.params.projectId, req.user.id);
  next();
}

export async function taskMember(req, res, next) {
  req.task = await taskService.findTask(req.params.taskId);
  req.role = await projectService.getRole(req.task.project_id, req.user.id);
  next();
}

export function ownerOnly(req, res, next) {
  if (req.role !== 'owner') throw forbidden('Ovo može samo vlasnik projekta');
  next();
}
