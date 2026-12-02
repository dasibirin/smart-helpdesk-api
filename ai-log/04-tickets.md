# שלב 4 — השכבות של פניות ובדיקות עסקיות

## מטרה
לבנות את ישות הפנייה, כולל הבדיקות העסקיות שמחברות אותה לקטגוריות.

## מה נעשה
- `tickets.repository.js` — מערך פניות + 5 פונקציות + **`findByCategoryId`**.
- `tickets.service.js`:
  - "לא נמצא" ← `AppError(404)`.
  - **בדיקה עסקית**: `categoryId` חייב להתאים לקטגוריה קיימת (`categories.repository.findById`) ← אחרת 404.
  - הבדיקה מתבצעת ב-`create` ובכל `update` שמשנה את `categoryId`.
- `tickets.controller.js`, `tickets.routes.js` — כמו בקטגוריות.
- `categories.service.remove` — **בדיקה עסקית**: אם קיימות פניות בקטגוריה ← `AppError(409)`.
- חיבור ב-`app.js`.

## קבצים שנוצרו
- `src/repositories/tickets.repository.js`
- `src/services/tickets.service.js`
- `src/controllers/tickets.controller.js`
- `src/routes/tickets.routes.js`

## קבצים שעודכנו
- `src/services/categories.service.js` (בדיקת 409)
- `src/app.js`

## החלטות
- `status: 'open'` ו-`createdAt` נקבעים בשרת ב-`create` — לא מגיעים מהלקוח.
- `categories.service` פונה ל-`tickets.repository` (ולא ל-`tickets.service`) — כדי למנוע תלות מעגלית בין השירותים.
- `update` מגן על `createdAt` מפני שינוי על ידי הלקוח.
