import { HttpError } from '../utils/httpError.js';

export function routeNotFound(req, res) {
  res.status(404).json({ error: `Ruta ${req.method} ${req.path} ne postoji` });
}

export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  if (err instanceof HttpError) {
    return res.status(err.status).json({ error: err.message, fields: err.fields });
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Telo zahteva nije ispravan JSON' });
  }
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Zahtev je prevelik' });
  }

  console.error(err);
  res.status(500).json({ error: 'Greška na serveru, pokušaj ponovo' });
}
