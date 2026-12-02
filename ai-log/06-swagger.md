# שלב 6 — תיעוד OpenAPI ו-Swagger UI

## מטרה
לחשוף תיעוד חי ואינטראקטיבי של ה-API בכתובת `/api-docs`, מסונכרן עם הקוד.

## מה נעשה
- יצירת `src/docs/openapi.json` (OpenAPI 3.0.3) על בסיס ה-routes וסכמות ה-Zod:
  - נתיבי קטגוריות ופניות (5 לכל אחת) + `/health`.
  - סכמות: `Category`, `CategoryInput`, `CategoryUpdate`, `Ticket`, `TicketInput`, `TicketUpdate`, `ErrorResponse`.
  - תשובות שגיאה משותפות: `BadRequest`, `NotFound`, `Conflict`.
  - כל חוקי ה-`minLength`/`maxLength`, ערכי `enum`, וברירת המחדל של `priority`.
- חיבור `swagger-ui-express` ב-`app.js` בכתובת `/api-docs`.
- הוספת `swagger-ui-express` ל-`package.json`.

## קבצים שנוצרו
- `src/docs/openapi.json`

## קבצים שעודכנו
- `src/app.js`
- `package.json`

## החלטות
- `openapi.json` הוא **תוצר**, לא מקור. המקור: routes + schemas + errorHandler.
- לא כותבים את התיעוד "מהזיכרון" — הוא נגזר מהקוד.
- `status` ו-`createdAt` לא מתועדים כשדות קלט ביצירת פנייה — כי השרת קובע אותם.
