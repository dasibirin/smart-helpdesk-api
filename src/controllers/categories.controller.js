import * as categoriesService from '../services/categories.service.js';

/**
 * שכבת הקונטרולר — היחידה שמכירה req/res.
 * אין try/catch: שגיאה שנזרקת מגיעה אוטומטית ל-errorHandler (Express 5).
 */
export const list = async (req, res) => {
  const categories = await categoriesService.getAll();
  res.status(200).json({ data: categories, count: categories.length });
};

export const getById = async (req, res) => {
  const category = await categoriesService.getById(req.params.id);
  res.status(200).json({ data: category });
};

export const create = async (req, res) => {
  const category = await categoriesService.create(req.body);
  res.status(201).json({ data: category });
};

export const update = async (req, res) => {
  const category = await categoriesService.update(req.params.id, req.body);
  res.status(200).json({ data: category });
};

export const remove = async (req, res) => {
  await categoriesService.remove(req.params.id);
  res.status(204).send();
};
