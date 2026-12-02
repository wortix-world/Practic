import { apiRequest } from "./client";

const PRODUCTS_PATH = "/products";

export const getProducts = () =>
  apiRequest(PRODUCTS_PATH, {
    errorMessage: "Не удалось загрузить товары",
  });

export const getProduct = (id) =>
  apiRequest(`${PRODUCTS_PATH}/${id}`, {
    errorMessage: "Не удалось загрузить товар",
  });

export const createProduct = (data) =>
  apiRequest(PRODUCTS_PATH, {
    method: "POST",
    data,
    errorMessage: "Не удалось добавить товар",
  });

export const updateProduct = (id, data) =>
  apiRequest(`${PRODUCTS_PATH}/${id}`, {
    method: "PATCH",
    data,
    errorMessage: "Не удалось обновить товар",
  });

export const updateProductCategory = (id, category) =>
  apiRequest(`${PRODUCTS_PATH}/${id}`, {
    method: "PATCH",
    data: { category },
    errorMessage: "Не удалось обновить товар",
  });

export const deleteProduct = (id) =>
  apiRequest(`${PRODUCTS_PATH}/${id}`, {
    method: "DELETE",
    errorMessage: "Не удалось удалить товар",
  });