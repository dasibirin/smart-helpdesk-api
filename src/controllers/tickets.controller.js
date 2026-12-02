import * as ticketsService from '../services/tickets.service.js';

/**
 * שכבת הקונטרולר — היחידה שמכירה req/res.
 * אין try/catch: שגיאה שנזרקת מגיעה אוטומטית ל-errorHandler (Express 5).
 */
export const list = async (req, res) => {
  const tickets = await ticketsService.getAll();
  res.status(200).json({ data: tickets, count: tickets.length });
};

export const getById = async (req, res) => {
  const ticket = await ticketsService.getById(req.params.id);
  res.status(200).json({ data: ticket });
};

export const create = async (req, res) => {
  const ticket = await ticketsService.create(req.body);
  res.status(201).json({ data: ticket });
};

export const update = async (req, res) => {
  const ticket = await ticketsService.update(req.params.id, req.body);
  res.status(200).json({ data: ticket });
};

export const remove = async (req, res) => {
  await ticketsService.remove(req.params.id);
  res.status(204).send();
};
