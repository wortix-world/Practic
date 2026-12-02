import { createContext, useContext, useEffect, useState } from "react";

const CART_STORAGE_KEY = "react-practice-cart";
const CartContext = createContext(null);

function readSavedCart() {
  try {
    const storedCart = localStorage.getItem(CART_STORAGE_KEY);
    const items = storedCart ? JSON.parse(storedCart) : [];

    if (
      !Array.isArray(items) ||
      items.some(
        (item) =>
          !item ||
          item.id === undefined ||
          !Number.isInteger(item.quantity) ||
          item.quantity < 1,
      )
    ) {
      throw new Error("В сохранённых данных корзины неверный формат.");
    }

    return { items, error: "" };
  } catch (error) {
    return {
      items: [],
      error: `Не удалось загрузить корзину: ${error.message}`,
    };
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(readSavedCart);

  useEffect(() => {
    if (cart.error) return;

    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart.items));
    } catch (error) {
      setCart((current) => ({
        ...current,
        error: `Не удалось сохранить корзину: ${error.message}`,
      }));
    }
  }, [cart]);

  const addItem = (product) => {
    setCart((current) => {
      const existingItem = current.items.find(
        (item) => String(item.id) === String(product.id),
      );

      const items = existingItem
        ? current.items.map((item) =>
            String(item.id) === String(product.id)
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          )
        : [...current.items, { ...product, quantity: 1 }];

      return { items, error: "" };
    });
  };

  const removeItem = (productId) => {
    setCart((current) => ({
      ...current,
      items: current.items.filter(
        (item) => String(item.id) !== String(productId),
      ),
    }));
  };

  const value = { items: cart.items, error: cart.error, addItem, removeItem };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart должен использоваться внутри CartProvider.");
  }

  return context;
}
