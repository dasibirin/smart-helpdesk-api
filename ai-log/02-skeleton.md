# שלב 2 — שלד הפרויקט, AppError ו-errorHandler

## מטרה
לבנות את התשתית הבסיסית: אפליקציית Express שעולה, ומנגנון שגיאות מרכזי.

## מה נעשה
- `package.json` עם `"type": "module"`.
- הפרדת `app.js` (בונה Express, מייצא `app`) מ-`server.js` (טוען `.env`, מפעיל `listen`).
- `.env` + `.env.example` עם `PORT`.
- `.gitignore` — `node_modules/`, `.env`.
- `AppError` — מחלקה שיורשת מ-`Error`, נושאת `statusCode`. סדר: `(message, statusCode)`.
- `errorHandler` — middleware עם 4 פרמטרים, נרשם אחרון.
- `notFound` — 404 כללי.

## קבצים שנוצרו
- `package.json`, `.env`, `.env.example`, `.gitignore`
- `src/app.js`, `src/server.js`
- `src/utils/AppError.js`
- `src/middlewares/errorHandler.js`, `src/middlewares/notFound.js`

## החלטות
- **בלי `app.listen()` ב-`app.js`** — כדי לאפשר בדיקות אוטומטיות בעתיד.
- פורמט שגיאה אחיד: `{ success: false, error: { message } }`.
- שגיאה בלי `statusCode` (לא `AppError`) — תמיד 500, עם הודעה גנרית.
