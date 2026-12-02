import { AppError } from '../utils/AppError.js';

/**
 * 404 כללי לכל נתיב שלא הוגדר.
 * מקבל את הבקשה אחרי כל ה-routes, וזורק שגיאה ל-errorHandler.
 */
export const notFound = (req, res, next) => {
  next(new AppError(`הנתיב ${req.method} ${req.originalUrl} לא נמצא`, 404));
};
