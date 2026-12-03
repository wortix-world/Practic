import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase";
import { firestoreRequest, sortById } from "./client";

const categoriesCollection = collection(db, "categories");

export const getCategories = () =>
  firestoreRequest("Не удалось загрузить категории", async () => {
    const snapshot = await getDocs(categoriesCollection);
    return sortById(
      snapshot.docs.map((category) => ({
        ...category.data(),
        id: category.id,
      })),
    );
  });

export const createCategory = (data) =>
  firestoreRequest("Не удалось добавить категорию", async () => {
    const category = await addDoc(categoriesCollection, data);
    return { ...data, id: category.id };
  });

export const updateCategory = (id, data) =>
  firestoreRequest("Не удалось обновить категорию", async () => {
    await updateDoc(doc(db, "categories", String(id)), data);
    return { ...data, id };
  });

export const deleteCategory = (id) =>
  firestoreRequest("Не удалось удалить категорию", () =>
    deleteDoc(doc(db, "categories", String(id))),
  );