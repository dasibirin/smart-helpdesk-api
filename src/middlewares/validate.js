import { AppError } from '../utils/AppError.js';

/**
 * middleware גנרי לוולידציית מבנה.
 * מקבל סכמת Zod ומחזיר middleware של Express.
 * תקין  → req.body = נתונים נקיים (עם default, בלי שדות זרים) + next()
 * שגוי  → next(AppError 400) אל ה-errorHandler
 */
export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    const details = result.error.issues
      .map((issue) => {
        const field = issue.path.length > 0 ? issue.path.join('.') : 'body';
        return `${field}: ${issue.message}`;
      })
      .join(' | ');

    return next(new AppError(`שגיאה בקלט הנתונים — ${details}`, 400));
  }

  req.body = result.data;
  next();
};
