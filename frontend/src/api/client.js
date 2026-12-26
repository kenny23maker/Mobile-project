import { readToken } from '@/session/tokenStore';

const API_URL = process.env.EXPO_PUBLIC_API_URL;

let onSessionExpired = () => {};

export function setSessionExpiredHandler(handler) {
  onSessionExpired = handler;
}

async function send(method, path, body) {
  const token = await readToken();
  const headers = {};
  if (body) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${API_URL}/api${path}`, {
      method,
      headers,
      body: body && JSON.stringify(body),
    });
  } catch {
    throw new Error('Server nije dostupan. Proveri mrežu i adresu u .env fajlu.');
  }

  const result = await response.json().catch(() => null);
  if (response.ok) return result;

  if (response.status === 401 && token) onSessionExpired();
  const error = new Error(result?.error ?? `Greška ${response.status}`);
  error.status = response.status;
  error.fields = result?.fields ?? {};
  throw error;
}

export const api = {
  get: (path) => send('GET', path),
  post: (path, body) => send('POST', path, body),
  put: (path, body) => send('PUT', path, body),
  patch: (path, body) => send('PATCH', path, body),
  remove: (path) => send('DELETE', path),
};
