# שלב 3 — השכבות של קטגוריות

## מטרה
לבנות את הזרימה המלאה של ישות אחת (קטגוריה) בחמש שכבות.

## מה נעשה
- `categories.repository.js` — מערך בזיכרון + `findAll`, `findById`, `create`, `update`, `remove` (כולם `async`).
- `categories.service.js` — "לא נמצא" ← `AppError(404)`.
- `categories.controller.js` — 5 פעולות; סטטוסים 200/201/204; **בלי `try/catch`**.
- `categories.routes.js` — 5 נתיבים REST.
- חיבור ב-`app.js`: `app.use('/api/categories', categoriesRoutes)`.

## קבצים שנוצרו
- `src/repositories/categories.repository.js`
- `src/services/categories.service.js`
- `src/controllers/categories.controller.js`
- `src/routes/categories.routes.js`

## החלטות
- `id` נוצר ב-repository עם `randomUUID()` — לא מגיע מהלקוח.
- `update` מבצע **מיזוג** (`{ ...old, ...data, id }`) — לא החלפה מלאה.
- `DELETE` מחזיר 204, ללא גוף תשובה.
- בשלב זה אין ולידציה — היא מגיעה בשלב 5.
