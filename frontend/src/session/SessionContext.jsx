import { createContext, use, useEffect, useState } from 'react';
import { api, setSessionExpiredHandler } from '@/api/client';
import { clearToken, readToken, saveToken } from './tokenStore';

const SessionContext = createContext(null);

export const useSession = () => use(SessionContext);

export function SessionProvider({ children }) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState('loading');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    setSessionExpiredHandler(async () => {
      await clearToken();
      setUser(null);
    });
  }, []);

  useEffect(() => {
    async function restore() {
      try {
        if (await readToken()) setUser(await api.get('/auth/me'));
        setStatus('ready');
      } catch (error) {
        setStatus(error.status === 401 ? 'ready' : 'offline');
      }
    }
    restore();
  }, [attempt]);

  async function enter(path, values) {
    const result = await api.post(path, values);
    await saveToken(result.token);
    setUser(result.user);
  }

  async function logout() {
    try {
      await api.post('/auth/logout');
    } finally {
      await clearToken();
      setUser(null);
    }
  }

  const value = {
    user,
    status,
    setUser,
    logout,
    login: (values) => enter('/auth/login', values),
    register: (values) => enter('/auth/register', values),
    retry: () => {
      setStatus('loading');
      setAttempt((current) => current + 1);
    },
  };

  return <SessionContext value={value}>{children}</SessionContext>;
}
