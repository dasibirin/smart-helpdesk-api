import { z } from 'zod';

/**
 * סכימות ולידציית מבנה (Shape) לפניות.
 * בדיקות עסקיות (כמו "הקטגוריה קיימת") אינן כאן — הן ב-service.
 * status ו-createdAt אינם מגיעים מהלקוח — השרת קובע אותם.
 */

const titleField = z
  .string()
  .trim()
  .min(3, 'הכותרת חייבת להכיל לפחות 3 תווים');

const descriptionField = z
  .string()
  .trim()
  .min(10, 'התיאור חייב להכיל לפחות 10 תווים');

const categoryIdField = z
  .string()
  .trim()
  .min(1, 'נדרש מזהה קטגוריה');

const priorityField = z.enum(['low', 'medium', 'high'], {
  message: 'הדחיפות חייבת להיות low, medium או high',
});

const statusField = z.enum(['open', 'in_progress', 'resolved'], {
  message: 'הסטטוס חייב להיות open, in_progress או resolved',
});

const reporterEmailField = z
  .string()
  .trim()
  .email('כתובת המייל אינה תקינה')
  .optional();

export const createTicketSchema = z.object({
  title: titleField,
  description: descriptionField,
  categoryId: categoryIdField,
  priority: priorityField.default('medium'),
  reporterEmail: reporterEmailField,
});

export const updateTicketSchema = z
  .object({
    title: titleField.optional(),
    description: descriptionField.optional(),
    categoryId: categoryIdField.optional(),
    priority: priorityField.optional(),
    status: statusField.optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'נדרש לפחות שדה אחד לעדכון',
  });
