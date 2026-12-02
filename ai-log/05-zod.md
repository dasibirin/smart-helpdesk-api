# שלב 5 — ולידציית מבנה עם Zod

## מטרה
לאמת את מבנה הקלט בשער השרת, לפני שהבקשה מגיעה ל-controller.

## מה נעשה
- התקנת `zod`.
- `categories.schema.js`: `createCategorySchema` (`name` 2–50 חובה, `description` ≤200 אופציונלי), `updateCategorySchema` (הכל אופציונלי + לפחות שדה אחד).
- `tickets.schema.js`:
  - `createTicketSchema` — `title` ≥3, `description` ≥10, `categoryId` לא ריק, `priority` enum עם default `medium`.
  - `updateTicketSchema` — כל השדות אופציונליים (כולל `status`) + לפחות שדה אחד.
- `validate.js` — middleware גנרי: `schema.safeParse(req.body)`.
  - תקין ← `req.body = result.data` ואז `next()`.
  - שגוי ← `next(new AppError(..., 400))` אל `errorHandler`.
- חיבור `validate(...)` ל-POST ול-PUT בשני קובצי ה-routes.

## קבצים שנוצרו
- `src/schemas/categories.schema.js`
- `src/schemas/tickets.schema.js`
- `src/middlewares/validate.js`

## קבצים שעודכנו
- `src/routes/categories.routes.js`
- `src/routes/tickets.routes.js`

## החלטות
- `status` ו-`createdAt` **לא** בסכמות — Zod מנקה שדות זרים, כך הלקוח לא יכול "לשתול" אותם.
- `safeParse` ולא `parse` — כדי שנוכל לעצב את השגיאה בעצמנו.
- הפרדה ברורה: בדיקות מבנה ב-Zod, בדיקות עסקיות ב-service.
