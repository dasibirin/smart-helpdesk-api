import express from 'express';
import swaggerUi from 'swagger-ui-express';
import openapiDocument from './docs/openapi.json' with { type: 'json' };
import categoriesRoutes from './routes/categories.routes.js';
import ticketsRoutes from './routes/tickets.routes.js';
import { notFound } from './middlewares/notFound.js';
import { errorHandler } from './middlewares/errorHandler.js';

/**
 * בונה ומגדיר את אפליקציית Express.
 * אין כאן app.listen() — ההפעלה בפועל נעשית ב-server.js.
 */
const app = express();

// קלט JSON + pretty print בזמן פיתוח
app.use(express.json());
if (process.env.NODE_ENV !== 'production') {
  app.set('json spaces', 2);
}

// נתיב בדיקת חיים
app.get('/health', (req, res) => {
  res.status(200).json({ data: { status: 'ok' } });
});

// --- תיעוד ---
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openapiDocument));

// --- routes ---
app.use('/api/categories', categoriesRoutes);
app.use('/api/tickets', ticketsRoutes);

// נתיב לא קיים ← 404
app.use(notFound);

// רשת הביטחון ← חייב להיות אחרון
app.use(errorHandler);

export default app;
