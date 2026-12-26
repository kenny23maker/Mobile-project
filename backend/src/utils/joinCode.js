import { randomInt } from 'node:crypto';

// Bez O, 0, I i 1 jer se lako pomesaju kad se kod prepisuje.
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function generateJoinCode() {
  return Array.from({ length: 6 }, () => ALPHABET[randomInt(ALPHABET.length)]).join('');
}
