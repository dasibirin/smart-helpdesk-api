# ai-log — תיעוד שלבי העבודה

תיעוד העבודה על פרויקט **Smart Helpdesk API**, שלב אחרי שלב, לפי הוראות המטלה.

## שלבים

| # | קובץ | נושא |
|---|---|---|
| 1 | [01-init.md](01-init.md) | אתחול הפרויקט וקובץ `CLAUDE.md` |
| 2 | [02-skeleton.md](02-skeleton.md) | שלד הפרויקט, `AppError` ו-`errorHandler` |
| 3 | [03-categories.md](03-categories.md) | השכבות של קטגוריות |
| 4 | [04-tickets.md](04-tickets.md) | השכבות של פניות ובדיקות עסקיות |
| 5 | [05-zod.md](05-zod.md) | ולידציית מבנה עם Zod |
| 6 | [06-swagger.md](06-swagger.md) | תיעוד OpenAPI ו-Swagger UI |
| 7 | [07-sync-test.md](07-sync-test.md) | תרגיל בדיקת סנכרון |

## ארכיטקטורה

```
route → validate(Zod) → controller → service → repository
                            ↑
                        errorHandler ← AppError
```

## הרצה

```bash
npm install
npm run dev
```

- API: `http://localhost:3000/api`
- תיעוד: `http://localhost:3000/api-docs`
- בדיקת חיים: `http://localhost:3000/health`
