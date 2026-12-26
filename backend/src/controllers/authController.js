import * as authService from '../services/authService.js';

export async function register(req, res) {
  res.status(201).json(await authService.register(req.body));
}

export async function login(req, res) {
  res.json(await authService.login(req.body));
}

export async function logout(req, res) {
  await authService.logout(req.sessionId);
  res.json({ message: 'Odjava je uspela' });
}

export function me(req, res) {
  res.json(req.user);
}

export async function updateMe(req, res) {
  res.json(await authService.updateProfile(req.user.id, req.body));
}
