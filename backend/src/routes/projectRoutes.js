import { Router } from 'express';
import * as projects from '../controllers/projectController.js';
import * as tasks from '../controllers/taskController.js';
import { ownerOnly, projectMember } from '../middleware/access.js';
import { authenticate } from '../middleware/authenticate.js';
import { checkId, validateBody, validateQuery } from '../middleware/validate.js';
import { joinBody, projectBody, taskBody, taskFilter } from '../validation/schemas.js';

const router = Router();

router.use(authenticate);
router.param('projectId', checkId);
router.param('memberId', checkId);

router.get('/', projects.list);
router.post('/', validateBody(projectBody), projects.create);
router.post('/join', validateBody(joinBody), projects.join);

router.get('/:projectId', projectMember, projects.show);
router.put('/:projectId', projectMember, ownerOnly, validateBody(projectBody), projects.replace);
router.delete('/:projectId', projectMember, ownerOnly, projects.remove);
router.delete('/:projectId/members/:memberId', projectMember, projects.removeMember);

router.get('/:projectId/tasks', projectMember, validateQuery(taskFilter), tasks.listForProject);
router.post('/:projectId/tasks', projectMember, validateBody(taskBody), tasks.create);

export default router;
