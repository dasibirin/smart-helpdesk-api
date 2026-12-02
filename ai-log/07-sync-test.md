# שלב 7 — תרגיל בדיקת סנכרון

## מטרה
לבדוק שכלל הסנכרון ב-`CLAUDE.md` עובד בפועל: שינוי בסכמת Zod גורר עדכון אוטומטי של ה-OpenAPI.

## התרגיל
הוספת שדה אופציונלי `reporterEmail` לסכמת יצירת פנייה:
```js
reporterEmail: z.string().trim().email('כתובת המייל אינה תקינה').optional()
```

## מה נעשה
- **שינוי ב-Zod**: הוספת `reporterEmail` ל-`createTicketSchema` בלבד (לא ל-`updateTicketSchema`).
- **סנכרון ה-OpenAPI** (לפי כלל ה-CLAUDE.md, ללא בקשה מפורשת):
  - `TicketInput` — נוסף `reporterEmail: { type: string, format: email }`.
  - `Ticket` (סכמת התגובה) — נוסף אותו שדה.

## קבצים שעודכנו
- `src/schemas/tickets.schema.js`
- `src/docs/openapi.json`

## בדיקות
| בקשה | צפוי |
|---|---|
| POST ללא `reporterEmail` | 201 |
| POST עם `reporterEmail: "a@b.co"` | 201 |
| POST עם `reporterEmail: "not-email"` | 400 — "כתובת המייל אינה תקינה" |
| `/api-docs` | מציג את `reporterEmail` בסכמת `TicketInput` |

## מסקנה
הכלל ב-`CLAUDE.md` עובד: שינוי בסכמה נעשה, והתיעוד עודכן מיידית ובאופן עקבי — בלי Documentation Drift.
