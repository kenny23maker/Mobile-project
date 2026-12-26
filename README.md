# Etapa

Aplikacija za timski rad na projektima. Korisnik pravi projekat, ekipa ulazi preko koda od 6 znakova, a posao se deli na zadatke sa statusom, prioritetom, rokom, izvršiocem i komentarima.

- `backend/`: Node.js i Express API, baza je Supabase (PostgreSQL)
- `frontend/`: React Native aplikacija (Expo SDK 57, Expo Router)

## 1. Baza

1. Napravi projekat na [supabase.com](https://supabase.com).
2. U **SQL Editor** nalepi ceo `backend/database/schema.sql` i pokreni ga jednom.
3. U podešavanjima projekta nađi **Project URL** i **secret key** (`sb_secret_...`).

## 2. Backend

```
cd backend
npm install
copy .env.example .env
npm run dev
```

Pre pokretanja popuni `.env`. Vrednost za `JWT_SECRET` napravi ovako:

```
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Provera: http://localhost:3000/api/health vraća `{"ok":true}`.

## 3. Frontend

```
cd frontend
npm install
copy .env.example .env
npx expo start -c
```

U `frontend/.env` upiši IP adresu računara (`ipconfig`, IPv4), na primer `EXPO_PUBLIC_API_URL=http://192.168.1.10:3000`. Telefon i računar moraju biti na istoj mreži. Za browser može `http://localhost:3000`.

## 4. Postman

Uvezi `backend/postman/Etapa.postman_collection.json` i pokreni celu kolekciju, redom od prvog zahteva. Isto iz terminala, dok backend radi: `npm run test:api`.

Kolekcija na kraju briše projekat i zadatak, a tri test naloga ostaju u tabeli `users`.

## Baza podataka

| Tabela | Sadržaj | Veze |
| --- | --- | --- |
| `users` | nalozi | |
| `sessions` | aktivne prijave | pripada korisniku |
| `projects` | projekti i kod za ulazak | |
| `memberships` | ko je u kom projektu i sa kojom ulogom | povezuje `users` i `projects` (N:M) |
| `tasks` | zadaci | pripada projektu, izvršilac je član projekta |
| `comments` | komentari | pripada zadatku i autoru |

## API

Sve osim `health`, `register` i `login` traži zaglavlje `Authorization: Bearer <token>`. Greška ima oblik `{ "error": "poruka", "fields": { } }`, a `fields` postoji samo kod validacije.

| Metoda | Adresa | Opis |
| --- | --- | --- |
| GET | `/api/health` | provera servera |
| POST | `/api/auth/register` | registracija |
| POST | `/api/auth/login` | prijava |
| POST | `/api/auth/logout` | odjava, briše sesiju |
| GET, PATCH | `/api/auth/me` | moj nalog, izmena imena |
| GET, POST | `/api/projects` | moji projekti, novi projekat |
| POST | `/api/projects/join` | ulazak preko koda |
| GET | `/api/projects/:projectId` | projekat, članovi i napredak |
| PUT, DELETE | `/api/projects/:projectId` | izmena i brisanje, samo vlasnik |
| DELETE | `/api/projects/:projectId/members/:memberId` | uklanjanje člana ili napuštanje |
| GET, POST | `/api/projects/:projectId/tasks` | zadaci (filter `?status=`), novi zadatak |
| GET | `/api/tasks/assigned` | nezavršeni zadaci dodeljeni meni |
| GET, PUT, DELETE | `/api/tasks/:taskId` | jedan zadatak |
| PATCH | `/api/tasks/:taskId/status` | promena statusa |
| GET, POST | `/api/tasks/:taskId/comments` | komentari |
| DELETE | `/api/tasks/:taskId/comments/:commentId` | brisanje, autor ili vlasnik projekta |
