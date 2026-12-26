import { badRequest, notFound } from '../utils/httpError.js';
import { idParam } from '../validation/schemas.js';

function parse(schema, value) {
  const result = schema.safeParse(value ?? {});
  if (result.success) return result.data;

  const fields = {};
  for (const issue of result.error.issues) {
    fields[issue.path.join('.') || 'body'] ??= issue.message;
  }
  throw badRequest(Object.values(fields)[0], fields);
}

export const validateBody = (schema) => (req, res, next) => {
  req.body = parse(schema, req.body);
  next();
};

export const validateQuery = (schema) => (req, res, next) => {
  req.filter = parse(schema, req.query);
  next();
};

export function checkId(req, res, next, value) {
  if (!idParam.safeParse(value).success) throw notFound('Tražena stavka ne postoji');
  next();
}
