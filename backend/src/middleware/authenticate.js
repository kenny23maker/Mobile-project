import * as authService from '../services/authService.js';
import { unauthorized } from '../utils/httpError.js';

export async function authenticate(req, res, next) {
  const [type, token] = (req.headers.authorization ?? '').split(' ');
  if (type !== 'Bearer' || !token) throw unauthorized('Prijavi se da nastaviš');

  const { user, sessionId } = await authService.resolveToken(token);
  req.user = user;
  req.sessionId = sessionId;
  next();
}
