import 'dotenv/config';
import app from './app.js';

const PORT = process.env.PORT ?? 3000;

if (!process.env.PORT) {
  console.warn('[WARN] PORT לא הוגדר ב-.env — משתמש בברירת מחדל 3000');
}

app.listen(PORT, () => {
  console.log(`[INFO] שרת רץ על http://localhost:${PORT}`);
});
