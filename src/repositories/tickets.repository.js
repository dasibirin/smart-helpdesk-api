import { randomUUID } from 'node:crypto';
import * as categoriesRepository from './categories.repository.js';

/**
 * שכבת הגישה לנתונים של פניות.
 * הנתונים בזיכרון (מערך) — יוחלף במסד נתונים ביחידות הבאות.
 * כל הפונקציות async בכוונה, כדי שחתימתן לא תשתנה.
 */
const initialCategories = await categoriesRepository.findAll();

const tickets = [
  {
    id: randomUUID(),
    title: 'טקסט לדוגמה',
    description: 'טקסט לדוגמה ארוך דיו',
    categoryId: initialCategories[0]?.id ?? null,
    priority: 'medium',
    status: 'open',
    createdAt: new Date().toISOString(),
  },
];

export const findAll = async () => tickets;

export const findById = async (id) => tickets.find((t) => t.id === id) ?? null;

export const findByCategoryId = async (categoryId) =>
  tickets.filter((t) => t.categoryId === categoryId);

export const create = async (data) => {
  const newTicket = {
    id: randomUUID(),
    ...data,
    status: 'open',
    createdAt: new Date().toISOString(),
  };
  tickets.push(newTicket);
  return newTicket;
};

export const update = async (id, data) => {
  const index = tickets.findIndex((t) => t.id === id);
  if (index === -1) return null;

  tickets[index] = {
    ...tickets[index],
    ...data,
    id,
    status: data.status ?? tickets[index].status,
    createdAt: tickets[index].createdAt,
  };
  return tickets[index];
};

export const remove = async (id) => {
  const index = tickets.findIndex((t) => t.id === id);
  if (index === -1) return false;

  tickets.splice(index, 1);
  return true;
};
