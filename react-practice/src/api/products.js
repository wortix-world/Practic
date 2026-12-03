import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase";
import { firestoreRequest, sortById } from "./client";
import { enrichProduct } from "../data/productSpecs";

const productsCollection = collection(db, "products");

export const getProducts = () =>
  firestoreRequest("Не удалось загрузить товары", async () => {
    const snapshot = await getDocs(productsCollection);
    return sortById(
      snapshot.docs.map((product) =>
        enrichProduct({ ...product.data(), id: product.id }),
      ),
    );
  });

export const getProduct = (id) =>
  firestoreRequest("Не удалось загрузить товар", async () => {
    const snapshot = await getDoc(doc(db, "products", String(id)));
    if (!snapshot.exists()) {
      throw new Error("Товар не найден");
    }
    return enrichProduct({ ...snapshot.data(), id: snapshot.id });
  });

export const createProduct = (data) =>
  firestoreRequest("Не удалось добавить товар", async () => {
    const product = await addDoc(productsCollection, data);
    return { ...data, id: product.id };
  });

export const updateProduct = (id, data) =>
  firestoreRequest("Не удалось обновить товар", async () => {
    const productRef = doc(db, "products", String(id));
    await updateDoc(productRef, data);
    const snapshot = await getDoc(productRef);
    return { ...snapshot.data(), id: snapshot.id };
  });

export const updateProductCategory = (id, category) =>
  firestoreRequest("Не удалось обновить категорию товара", () =>
    updateDoc(doc(db, "products", String(id)), { category }),
  );

export const deleteProduct = (id) =>
  firestoreRequest("Не удалось удалить товар", () =>
    deleteDoc(doc(db, "products", String(id))),
  );