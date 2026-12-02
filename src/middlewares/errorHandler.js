/**
 * ה-middleware המרכזי לטיפול בשגיאות.
 * חייב להיות רשום אחרון ב-app.js, ואחרי notFound.
 * חתימה של 4 פרמטרים — כך Express מזהה אותו כ-error handler.
 */
export const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  // לוג פנימי בלבד — לא נשלח ללקוח
  console.error(`[ERROR] ${req.method} ${req.originalUrl} → ${statusCode}:`, err);

  const message =
    statusCode === 500 ? 'שגיאת שרת פנימית' : err.message || 'התרחשה שגיאה';

  res.status(statusCode).json({
    success: false,
    error: { message },
  });
};
