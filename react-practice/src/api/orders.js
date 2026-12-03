import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase";
import { firestoreRequest, sortById } from "./client";

const ordersCollection = collection(db, "orders");

export const getOrders = () =>
  firestoreRequest("Не удалось загрузить заказы", async () => {
    const snapshot = await getDocs(ordersCollection);
    return sortById(
      snapshot.docs.map((order) => ({
        ...order.data(),
        id: order.id,
      })),
    );
  });

export const updateOrderStatus = (id, status) =>
  firestoreRequest("Не удалось изменить статус заказа", async () => {
    const orderRef = doc(db, "orders", String(id));
    await updateDoc(orderRef, { status });
    const snapshot = await getDoc(orderRef);
    return { ...snapshot.data(), id: snapshot.id };
  });

export const deleteOrder = (id) =>
  firestoreRequest("Не удалось удалить заказ", () =>
    deleteDoc(doc(db, "orders", String(id))),
  );