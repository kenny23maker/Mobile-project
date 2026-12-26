import { Router } from 'express';
import * as auth from '../controllers/authController.js';
import { authenticate } from '../middleware/authenticate.js';
import { validateBody } from '../middleware/validate.js';
import { loginBody, profileBody, registerBody } from '../validation/schemas.js';

const router = Router();

router.post('/register', validateBody(registerBody), auth.register);
router.post('/login', validateBody(loginBody), auth.login);
router.post('/logout', authenticate, auth.logout);
router.get('/me', authenticate, auth.me);
router.patch('/me', authenticate, validateBody(profileBody), auth.updateMe);

export default router;
