import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { db } from '../config/supabase.js';
import { conflict, unauthorized } from '../utils/httpError.js';
import { run } from '../utils/query.js';

const PUBLIC_FIELDS = 'id, full_name, email, created_at';
const UNIQUE_VIOLATION = '23505';

async function openSession(user) {
  const expiresAt = new Date(Date.now() + env.sessionDays * 24 * 60 * 60 * 1000);
  const session = await run(
    db
      .from('sessions')
      .insert({ user_id: user.id, expires_at: expiresAt.toISOString() })
      .select('id')
      .single()
  );

  const token = jwt.sign({ sid: session.id }, env.jwtSecret, {
    subject: user.id,
    expiresIn: `${env.sessionDays}d`,
  });
  return { token, user };
}

export async function register({ full_name, email, password }) {
  const password_hash = await bcrypt.hash(password, 10);
  const { data: user, error } = await db
    .from('users')
    .insert({ full_name, email, password_hash })
    .select(PUBLIC_FIELDS)
    .single();

  if (error?.code === UNIQUE_VIOLATION) throw conflict('Nalog sa ovim emailom već postoji');
  if (error) throw error;
  return openSession(user);
}

export async function login({ email, password }) {
  const found = await run(
    db.from('users').select(`${PUBLIC_FIELDS}, password_hash`).eq('email', email).maybeSingle()
  );
  const matches = found && (await bcrypt.compare(password, found.password_hash));
  if (!matches) throw unauthorized('Pogrešan email ili lozinka');

  const { password_hash, ...user } = found;
  return openSession(user);
}

export async function resolveToken(token) {
  let payload;
  try {
    payload = jwt.verify(token, env.jwtSecret, { algorithms: ['HS256'] });
  } catch {
    throw unauthorized('Sesija je istekla, prijavi se ponovo');
  }

  const session = await run(
    db
      .from('sessions')
      .select(`id, user:users(${PUBLIC_FIELDS})`)
      .eq('id', payload.sid)
      .gt('expires_at', new Date().toISOString())
      .maybeSingle()
  );
  if (!session) throw unauthorized('Sesija je istekla, prijavi se ponovo');
  return { user: session.user, sessionId: session.id };
}

export async function logout(sessionId) {
  await run(db.from('sessions').delete().eq('id', sessionId));
}

export async function updateProfile(userId, changes) {
  return run(db.from('users').update(changes).eq('id', userId).select(PUBLIC_FIELDS).single());
}
