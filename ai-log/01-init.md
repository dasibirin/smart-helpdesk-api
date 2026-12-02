# שלב 1 — אתחול הפרויקט וקובץ CLAUDE.md

## מטרה
להקים את פרויקט Smart Helpdesk ולהגדיר את "ספר החוקים" ל-AI.

## מה נעשה
- יצירת קובץ `CLAUDE.md` בתיקייה הראשית.
- הגדרת תיאור המערכת (categories, tickets; users/comments בעתיד).
- הגדרת סביבת עבודה: Node 20+, ES Modules בלבד (`import`/`export`), אסור `require`.
- הגדרת מבנה התיקיות המלא.
- הגדרת חוקי השכבות: routes → controllers → services → repositories.
- הגדרת פורמט תשובות אחיד (הצלחה ושגיאה).
- הוספת כלל: בכל שינוי ב-route או בסכמה — לעדכן את `openapi.json`.

## קבצים שנוצרו
- `CLAUDE.md`

## החלטות
- `middlewares/` (ברבים) ולא `middleware` — לפי מבנה השיעור.
- תיקיית `data` הוחלפה ב-`repositories` — הכנה למעבר בין מסדי נתונים.
- `CLAUDE.md` עודכן עם כל שיעור נוסף (1.1–1.5), ולא נכתב פעם אחת.
