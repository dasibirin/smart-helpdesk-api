/**
 * שגיאה "אפליקטיבית" — נושאת קוד סטטוס HTTP יחד עם ההודעה.
 * נזרקת מה-service (או מ-middleware הולידציה) ונתפסת ב-errorHandler.
 */
export class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
  }
}
