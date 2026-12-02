import { apiRequest } from "./client";

const ORDERS_PATH = "/orders";

export const getOrders = () =>
  apiRequest(ORDERS_PATH, {
    errorMessage: "Не удалось загрузить заказы",
  });

export const updateOrderStatus = (id, status) =>
  apiRequest(`${ORDERS_PATH}/${id}`, {
    method: "PATCH",
    data: { status },
    errorMessage: "Не удалось изменить статус заказа",
  });

export const deleteOrder = (id) =>
  apiRequest(`${ORDERS_PATH}/${id}`, {
    method: "DELETE",
    errorMessage: "Не удалось удалить заказ",
  });