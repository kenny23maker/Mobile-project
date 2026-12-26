import { Router } from 'express';
import * as comments from '../controllers/commentController.js';
import * as tasks from '../controllers/taskController.js';
import { taskMember } from '../middleware/access.js';
import { authenticate } from '../middleware/authenticate.js';
import { checkId, validateBody } from '../middleware/validate.js';
import { commentBody, taskBody, taskStatusBody } from '../validation/schemas.js';

const router = Router();

router.use(authenticate);
router.param('taskId', checkId);
router.param('commentId', checkId);

router.get('/assigned', tasks.listAssigned);

router.get('/:taskId', taskMember, tasks.show);
router.put('/:taskId', taskMember, validateBody(taskBody), tasks.replace);
router.patch('/:taskId/status', taskMember, validateBody(taskStatusBody), tasks.changeStatus);
router.delete('/:taskId', taskMember, tasks.remove);

router.get('/:taskId/comments', taskMember, comments.list);
router.post('/:taskId/comments', taskMember, validateBody(commentBody), comments.create);
router.delete('/:taskId/comments/:commentId', taskMember, comments.remove);

export default router;
