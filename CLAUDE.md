# CLAUDE.md — חוקי הפרויקט: Smart Helpdesk

> קובץ זה הוא "ספר החוקים" של הפרויקט.
> כל קוד שנכתב בפרויקט חייב לעמוד בכללים שלמטה. במקרה של ספק — הכלל בקובץ הזה גובר.
> אם נדרשת חריגה מכלל — יש לבקש אישור מפורשת לפני כתיבת הקוד.

---

## 1. תיאור המערכת

**Smart Helpdesk** — מערכת פניות תמיכה חכמה לארגון (IT / שירות לקוחות).

ישויות:

| ישות | שדות עיקריים | הערות |
|---|---|---|
| `category` | `id`, `name`, `description` | תחומי הפנייה (רשת, חומרה, הרשאות, הנהלת חשבונות) |
| `ticket` | `id`, `title`, `description`, `categoryId`, `priority`, `status`, `createdAt`, `updatedAt` | `priority`: `low` \| `medium` \| `high`. `status`: `open` \| `in_progress` \| `resolved` |
| `user` | `id`, `name`, `email` | יתווסף ביחידה עתידית |
| `comment` | `id`, `ticketId`, `userId`, `body`, `createdAt` | יתווסף ביחידה עתידית |

**בשלב הנוכחי:** הנתונים נשמרים במערך בזיכרון, בתוך קבצי ה-repositories (`src/repositories/`). אין מסד נתונים, אין משתמשים ואין תגובות. אל תוסיף קוד עבורם עד שיתבקש במפורש.

**המטרה העתידית:** לחבר את הפרויקט גם ל-SQL וגם ל-MongoDB — בלי לשנות קוד ב-`services` או ב-`controllers`.

---

## 2. סביבת עבודה

- **Node.js**: גרסה 20 ומעלה (`"type": "module"` ב-`package.json`).
- **מודולים**: ES Modules בלבד — `import` / `export`.
  - אסור מוחלט: `require()`, `module.exports`, `__dirname`, `__filename`.
  - להחלפה: `import.meta.url` ו-`fileURLToPath`.
- **ספריות**: `express`, `zod`, `swagger-ui-express`. אין להוסיף ספריות חדשות בלי בקשה מפורשת.
- **Express**: גרסה 5 — שגיאה שנזרקת ב-handler async מועברת אוטומטית ל-error handler.
- **משתני סביבה**: דרך `process.env` בלבד. `.env` נטען **רק** בקובץ `src/server.js` (עם `dotenv` או `node --env-file`). אין לכתוב סודות בקוד.
- **פונקציות אסינכרוניות**: כל פונקציה ב-`repositories` מוגדרת `async` ומחזירה `Promise` — **גם כשהנתונים נמצאים במערך בזיכרון**. כך חתימות הפונקציות לא משתנות כשנעבור למסד נתונים אמיתי.
- **שפה בקוד**: שמות משתנים, פונקציות וקבצים — באנגלית (`camelCase` למשתנים, `PascalCase` ל-classes). הודעות למשתמש — בעברית.

---

## 3. מבנה התיקיות (מחייב — אין להמציא מבנה אחר)

```
smart-helpdesk-api/
├── CLAUDE.md
├── .env
├── .env.example
├── .gitignore
├── package.json
└── src/
    ├── server.js                 # טוען .env, מייבא app, מפעיל listen
    ├── app.js                    # בונה Express, מחבר routes ו-middlewares, מייצא app
    ├── routes/
    │   ├── tickets.routes.js
    │   └── categories.routes.js
    ├── controllers/
    │   ├── tickets.controller.js
    │   └── categories.controller.js
    ├── services/
    │   ├── tickets.service.js
    │   └── categories.service.js
    ├── repositories/
    │   ├── tickets.repository.js
    │   └── categories.repository.js
    ├── schemas/
    │   ├── tickets.schema.js
    │   └── categories.schema.js
    ├── middlewares/
    │   ├── validate.js
    │   └── errorHandler.js
    ├── docs/
    │   └── openapi.json
    └── utils/
        └── AppError.js
```

- שם התיקייה הוא `middlewares` (ברבים) — לא `middleware`.
- אין תיקיית `data` — הוחלפה ב-`repositories`.
- **אין ליצור תיקיות או קבצים אחרים** בלי אישור מפורש.

---

## 4. חוקי השכבות

### `server.js`
- תפקידו **היחיד**: לטעון משתני סביבה, לייבא את `app` מ-`app.js`, ולהפעיל `app.listen(PORT)`.
- **אסור** להגדיר בו routes, middlewares, או לוגיקה עסקית.
- חייב לבדוק ש-`PORT` קיים, ולהציג שגיאה ברורה אם לא.

### `app.js`
- בונה את אפליקציית Express: `express.json()`, חיבור ה-routes, `notFound`, ו-`errorHandler` (אחרון).
- **מייצא את `app` בלבד** — אסור `app.listen()` בקובץ הזה, בכלל.
- סיבת ההפרדה: בדיקות אוטומטיות מייבאות את `app` ומריצות בקשות דרך `supertest` בלי לפתוח פורט אמיתי.

### `routes/`
- מגדיר נתיבים בלבד ומחבר ל-controller (`router.get('/:id', ticketsController.getById)`).
- **אסור** להכיל לוגיקה עסקית, גישה לנתונים, או גישה ל-`req`/`res` מעבר להעברה הלאה.
- שם הקובץ: `<resource>.routes.js`.

### `controllers/`
- היחיד שמטפל ישירות ב-`req`/`res`/`next`.
- קורא ל-service, ושולח תשובה בפורמט האחיד.
- **אסור**: גישה ל-repository, גישה לנתונים, או לוגיקה עסקית.
- בהצלחה: `res.status(200).json({ data })`; ביצירה: `res.status(201).json({ data })`.
- בשגיאה: `next(err)` בלבד — לא לשלוח שגיאה ידנית.

### `services/`
- לוגיקה עסקית בלבד (בדיקות עסקיות, הרכבה, חישובים).
- **אסור מוחלט**: `req`, `res`, `next`, ייבוא `express`.
- **אסור לפנות לנתונים ישירות** — כל גישה לנתונים עוברת דרך פונקציות ה-repository בלבד.
- מקבל נתונים פשוטים ומחזיר נתונים פשוטים.
- בשגיאה עסקית: זורק `AppError`.

### `repositories/` — שכבת הגישה לנתונים
- **השכבה היחידה** שנוגעת בנתונים (מערך בזיכרון בשלב זה, מסד נתונים בהמשך).
- חושף **אותו ממשק בדיוק** לכל ישות:
  ```
  findAll()          → כל הרשומות
  findById(id)       → רשומה אחת או null
  create(data)       → הרשומה החדשה
  update(id, data)   → הרשומה המעודכנת או null
  remove(id)         → true / false
  ```
- כל פונקציה מוגדרת `async` ומחזירה `Promise` — **גם מול מערך בזיכרון**.
- **אסור**: `req`, `res`, `next`, ייבוא `express`, או לוגיקה עסקית. ה-repository לא יודע למה מבקשים את הנתונים.
- **אסור** לשנות את חתימות הפונקציות האלו — זו ההתחייבות שמאפשרת להחליף מסד נתונים בלי שינוי ב-services וב-controllers.

### `middlewares/`
- `errorHandler`: היחיד ששולח שגיאות בפורמט האחיד. חייב להיות ה-middleware האחרון, עם 4 ארגומנטים.
- `validate(schema)`: פונקציה שמחזירה middleware גנרי. מריצה `schema.safeParse(req.body)`:
  - **תקין** → `req.body = result.data` (נתונים נקיים, עם `default`, ובלי שדות זרים) ואז `next()`.
  - **שגוי** → `next(new AppError('...', 400))` עם רשימת השדות השגויים, אל ה-`errorHandler`.
```

```js
// src/middlewares/validate.js
import { AppError } from '../utils/AppError.js';

export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    const details = result.error.issues
      .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
      .join(', ');
    return next(new AppError(`שגיאה בקלט הנתונים — ${details}`, 400));
  }
  req.body = result.data;
  next();
};
```

- שימוש ב-routes: `router.post('/', validate(createTicketSchema), ticketsController.create)`.
- `safeParse` (לא `parse`) — כדי לעצב את השגיאה שלנו ולא לתפוס חריגה.
- `notFound`: מחזיר 404 לכל נתיב שלא הוגדר.

### `schemas/` — ולידציית מבנה עם Zod
- מגדיר את סכימות הולידציה של כל ישות (שדות חובה, סוגים, אורך, `enum`, `default`).
- ייצוא סכימות בשמות `<action><Entity>Schema`: `createTicketSchema`, `updateTicketSchema`.
- אין בו גישה לנתונים או לוגיקה עסקית.

```js
// src/schemas/tickets.schema.js
import { z } from 'zod';

export const createTicketSchema = z.object({
  title: z.string().min(3).max(100),
  description: z.string().min(10),
  categoryId: z.string().min(1),
  priority: z.enum(['low', 'medium', 'high']).default('medium'),
});
```

### שני סוגי ולידציה — אין לערבב ביניהם

| סוג | מקום | דוגמאות |
|---|---|---|
| **מבנה** (Schema) | `middlewares/validate.js` + `schemas/` | שדה חובה, סוג, אורך, `enum`, `default` |
| **עסקית** (Business) | `services/` | קטגוריה קיימת? אסור לשנות פנייה `resolved`? כותרת כפולה? |

- **כלל הברזל:** לעולם לא לסמוך על הלקוח. כל קלט נבדק בשרת, גם אם ה-Frontend כבר בדק.
- בדיקה שדורשת פנייה ל-repository היא **עסקית** — ושמה בלבד.
- בדיקת מבנה ב-service = כפילות אסורה.

### `docs/` — תיעוד OpenAPI
- הקובץ היחיד: `src/docs/openapi.json` (מתאים לתקן OpenAPI 3).
- נחשף אוטומטית ב-`/api-docs` דרך `swagger-ui-express`, בהרכבה ב-`app.js`:
  ```js
  import swaggerUi from 'swagger-ui-express';
  import openapiDocument from './docs/openapi.json' with { type: 'json' };

  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openapiDocument));
  ```
- **`openapi.json` הוא תוצר, לא מקור.** מקור האמת היחיד הוא ה-routes + סכמות ה-Zod + `errorHandler`.
- אין לכתוב את התיעוד "מהזיכרון" — הוא נגזר מהקוד בפועל.

### `utils/`
- פונקציות עזר טהורות בלבד: `AppError`, פונקציות ולידציה/טרנספורמציה.

---

## 5. פורמט תשובות אחיד

### תשובת הצלחה
```json
{ "data": {} }
```
רשימה:
```json
{ "data": [], "count": 3 }
```

### תשובת שגיאה (הפורמט היחיד המותר)
```json
{
  "success": false,
  "error": {
    "message": "טקסט לדוגמה"
  }
}
```

- `success: false` — **תמיד** קיים בתשובת שגיאה. תשובות הצלחה אינן כוללות אותו בשלב זה.
- `message` — הודעה קריאה למשתמש (בעברית).
- הסטטוס (400/404/500) נשלח ב-HTTP status — הוא לא בתוך ה-JSON.
- אין להחזיר `stack trace` בתשובה — הוא נרשם ללוג בלבד.

### קודי סטטוס בשימוש
| מקרה | סטטוס |
|---|---|
| הצלחה | 200 |
| נוצר בהצלחה | 201 |
| קלט לא תקין | 400 |
| לא נמצא | 404 |
| כפילות | 409 |
| שגיאת שרת (לא צפויה) | 500 |

### יצירת שגיאות — `AppError`
```js
// src/utils/AppError.js
export class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}
```

- **סדר הפרמטרים מחייב**: `new AppError(message, statusCode)` — קודם ההודעה, ואחר כך הסטטוס.
- `statusCode` — מספר (400, 404, 409...).
- השימוש היחיד המותר הוא `throw new AppError(...)` — משכבת ה-service בלבד, או מ-middleware הוולידציה.

### `errorHandler` — ה-middleware המרכזי
```js
// src/middlewares/errorHandler.js
export const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  console.error(err); // לוג בלבד
  res.status(statusCode).json({
    success: false,
    error: { message: statusCode === 500 ? 'שגיאת שרת פנימית' : err.message },
  });
};
```

- **חייב** 4 פרמטרים בדיוק: `(err, req, res, next)` — אחרת Express לא מזהה אותו כ-error handler.
- **חייב** להיות רשום ב-`app.js` **אחרי** כל ה-routes (`app.use(errorHandler)` אחרון).
- הוא ה**יחיד** ששולח תשובת שגיאה בפורמט האחיד. אין `res.status(...).json()` לתגובת שגיאה בשום מקום אחר.
- שגיאה בלי `statusCode` (לא `AppError`) — תמיד 500, עם הודעה גנרית (אין לחשוף פרטים פנימיים).

---

## 6. כללי קוד

- ולידציה של קלט מתבצעת ב-middleware `validate` — **לפני** שהבקשה מגיעה ל-controller. הקונטרולר והשירות מניחים ש-`req.body` כבר נקי ומאומת.
- אין בדיקות מבנה (if על טיפוסים/אורך/enum) בקונטרולרים או בשירותים — הן שייכות ל-Zod.
- זרימת בקשה חייבת להיות בדיוק: `route → controller → service → repository`.
  אין דילוג של שכבות, ואין "קיצורי דרך" ישירים מה-controller ל-repository.
- אין קוד כפול: לוגיקה שמופיעה ביותר ממקום אחד עוברת ל-`utils/`.
- **אין** `try/catch` חוזר ב-controllers. שגיאה שנזרקת (async) ב-Express 5 מגיעה אוטומטית ל-`errorHandler`; לחילופין `next(err)`.
- **אסור** לשלוח תשובת שגיאה ידנית (`res.status(4xx).json(...)`) — כל שגיאה עוברת דרך `errorHandler` בלבד.
- `next` שמקבל ארגומנט (`next(err)`) מקפיץ ישירות ל-`errorHandler` — לעולם לא לקונטרולר הבא ב-routes.
- העדפה ל-`const`; `let` רק כשנדרש שינוי.
- אין `console.log` בקוד סופי — שימוש ב-logger פשוט.
- נתיבים בפורמט REST ובאותיות קטנות: `/api/tickets`, `/api/categories`, `/api/tickets/:id`.
- `.env.example` מכיל את כל משתני הסביבה בלי ערכים אמיתיים; `.env` נמצא ב-`.gitignore`.
- אין להשאיר קוד מוער או `TODO` לא מתועד.

---

## 7. סטטוס שלבים

| שלב | נושא | סטטוס |
|---|---|---|
| 1.1 | הכרת הפרויקט וכללי AI | ✅ הושלם |
| 1.2 | הפרדת `server.js` ו-`app.js`; מעבר ל-`repositories` | ✅ הושלם |
| 1.3 | ניהול שגיאות מרכזי (`AppError` + `errorHandler`) | ✅ הושלם |
| 1.4 | ולידציית קלט עם Zod + middleware `validate` | ✅ הושלם |
| 1.5 | תיעוד OpenAPI + Swagger UI + סנכרון מ-Zod | ✅ הושלם |

> **כלל ניהול השיעורים:** בכל שיעור — עדכון של קובץ זה לפי הנושא, ולסיום **שאלת הבנה אחת מסכמת** לכול השיעור.

---

## 8. כללי התנהגות ל-AI

- לעקוב אחרי המבנה והשכבות שלמעלה — לא להמציא תיקיות, קבצים או שכבות.
- לא לשנות את המבנה הקיים "בדרך אגב" — רק את מה שהתבקש.
- לא להוסיף ספריות, מסד נתונים, מערכת הרשאות, משתמשים או תגובות בלי בקשה מפורשת.
- לא לשנות חתימות של פונקציות ב-repositories — זו ההתחייבות לארכיטקטורה.
- **סנכרון תיעוד (כלל ברזל):** בכל שינוי ב-route, בסכמת Zod, או בפורמט תשובת השגיאה — **חובה לעדכן מיד** את `src/docs/openapi.json` בהתאמה. אין לסיים משימה עם תיעוד לא מסונכן.
- לפני עדכון התיעוד: לסרוק את `src/routes/`, `src/schemas/` ו-`src/middlewares/errorHandler.js` — לתעד רק את מה שקיים בקוד, כולל חוקי `min`/`max`, `enum`, `default`, ודוגמאות 400/404.
- אם בקשה סותרת חוק מהקובץ הזה — לעצור ולשאול לפני כתיבת קוד.
- להסביר את השיקולים לפני כתיבת קוד מורכב, ולשאול כשחסר מידע מהותי.
