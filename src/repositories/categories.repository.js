import { randomUUID } from 'node:crypto';

/**
 * שכבת הגישה לנתונים של קטגוריות.
 * הנתונים בזיכרון (מערך) — יוחלף במסד נתונים ביחידות הבאות.
 * כל הפונקציות async בכוונה, כדי שחתימתן לא תשתנה.
 */
let categories = [
  { id: randomUUID(), name: 'תקלות רשת', description: 'בעיות חיבור, אינטרנט ורשתות' },
  { id: randomUUID(), name: 'חומרה', description: 'מחשבים, מסכים וציוד היקפי' },
  { id: randomUUID(), name: 'הרשאות', description: 'גישות וסיסמאות' },
  { id: randomUUID(), name: 'הנהלת חשבונות', description: 'בעיות במערכות חשבונאיות' },
];

export const findAll = async () => categories;

export const findById = async (id) =>
  categories.find((category) => category.id === id) ?? null;

export const create = async (data) => {
  const newCategory = { id: randomUUID(), ...data };
  categories.push(newCategory);
  return newCategory;
};

export const update = async (id, data) => {
  const index = categories.findIndex((category) => category.id === id);
  if (index === -1) return null;

  categories[index] = { ...categories[index], ...data, id };
  return categories[index];
};

export const remove = async (id) => {
  const index = categories.findIndex((category) => category.id === id);
  if (index === -1) return false;

  categories.splice(index, 1);
  return true;
};
