import { apiRequest } from "./client";

const CATEGORIES_PATH = "/categories";

export const getCategories = () =>
  apiRequest(CATEGORIES_PATH, {
    errorMessage: "Не удалось загрузить категории",
  });

export const createCategory = (data) =>
  apiRequest(CATEGORIES_PATH, {
    method: "POST",
    data,
    errorMessage: "Не удалось добавить категорию",
  });

export const updateCategory = (id, data) =>
  apiRequest(`${CATEGORIES_PATH}/${id}`, {
    method: "PUT",
    data,
    errorMessage: "Не удалось обновить категорию",
  });

export const deleteCategory = (id) =>
  apiRequest(`${CATEGORIES_PATH}/${id}`, {
    method: "DELETE",
    errorMessage: "Не удалось удалить категорию",
  });