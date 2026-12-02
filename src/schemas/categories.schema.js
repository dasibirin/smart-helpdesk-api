import { z } from 'zod';

/**
 * סכימות ולידציית מבנה (Shape) לקטגוריות.
 * בדיקות עסקיות (כמו "אין פניות בקטגוריה") אינן כאן — הן ב-service.
 */

const nameField = z
  .string()
  .trim()
  .min(2, 'השם חייב להכיל לפחות 2 תווים')
  .max(50, 'השם יכול להכיל עד 50 תווים');

const descriptionField = z
  .string()
  .trim()
  .max(200, 'התיאור יכול להכיל עד 200 תווים')
  .optional();

export const createCategorySchema = z.object({
  name: nameField,
  description: descriptionField,
});

export const updateCategorySchema = z
  .object({
    name: nameField.optional(),
    description: descriptionField,
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'נדרש לפחות שדה אחד לעדכון',
  });
