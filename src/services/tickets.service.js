import { AppError } from '../utils/AppError.js';
import * as ticketsRepository from '../repositories/tickets.repository.js';
import * as categoriesRepository from '../repositories/categories.repository.js';

/**
 * לוגיקה עסקית של פניות.
 * אסור: req / res / express / גישה ישירה לנתונים.
 */

const assertCategoryExists = async (categoryId) => {
  const category = await categoriesRepository.findById(categoryId);
  if (!category) {
    throw new AppError('הקטגוריה לא קיימת', 404);
  }
};

export const getAll = async () => ticketsRepository.findAll();

export const getById = async (id) => {
  const ticket = await ticketsRepository.findById(id);
  if (!ticket) {
    throw new AppError('הפנייה לא נמצאה', 404);
  }
  return ticket;
};

export const create = async (data) => {
  await assertCategoryExists(data.categoryId);
  return ticketsRepository.create(data);
};

export const update = async (id, data) => {
  const exists = await ticketsRepository.findById(id);
  if (!exists) {
    throw new AppError('הפנייה לא נמצאה', 404);
  }

  if (data.categoryId !== undefined) {
    await assertCategoryExists(data.categoryId);
  }

  return ticketsRepository.update(id, data);
};

export const remove = async (id) => {
  const removed = await ticketsRepository.remove(id);
  if (!removed) {
    throw new AppError('הפנייה לא נמצאה', 404);
  }
};
