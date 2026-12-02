import { AppError } from '../utils/AppError.js';
import * as categoriesRepository from '../repositories/categories.repository.js';
import * as ticketsRepository from '../repositories/tickets.repository.js';

/**
 * לוגיקה עסקית של קטגוריות.
 * אסור: req / res / express / גישה ישירה לנתונים.
 */
export const getAll = async () => categoriesRepository.findAll();

export const getById = async (id) => {
  const category = await categoriesRepository.findById(id);
  if (!category) {
    throw new AppError('הקטגוריה לא נמצאה', 404);
  }
  return category;
};

export const create = async (data) => categoriesRepository.create(data);

export const update = async (id, data) => {
  const updated = await categoriesRepository.update(id, data);
  if (!updated) {
    throw new AppError('הקטגוריה לא נמצאה', 404);
  }
  return updated;
};

export const remove = async (id) => {
  const category = await categoriesRepository.findById(id);
  if (!category) {
    throw new AppError('הקטגוריה לא נמצאה', 404);
  }

  // ולידציה עסקית: אסור למחוק קטגוריה שעדיין משויכות אליה פניות
  const relatedTickets = await ticketsRepository.findByCategoryId(id);
  if (relatedTickets.length > 0) {
    throw new AppError('לא ניתן למחוק קטגוריה שיש בה פניות', 409);
  }

  await categoriesRepository.remove(id);
};
