import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const CART_STORAGE_KEY = "it-case-cart";
const CartContext = createContext(null);

function isValidCartItem(item) {
  return (
    item !== null &&
    typeof item === "object" &&
    item.productId !== undefined &&
    item.colorId !== undefined &&
    item.sizeId !== undefined &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0 &&
    Number.isFinite(item.price) &&
    item.price >= 0 &&
    typeof item.productName === "string" &&
    typeof item.colorName === "string" &&
    typeof item.sizeName === "string" &&
    (item.image === null || typeof item.image === "string")
  );
}

function readCart() {
  try {
    const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!savedCart) {
      return { items: [], error: "" };
    }

    const items = JSON.parse(savedCart);
    if (!Array.isArray(items) || !items.every(isValidCartItem)) {
      throw new Error("Сохранённые данные корзины имеют неверный формат");
    }

    return { items, error: "" };
  } catch (caughtError) {
    const message =
      caughtError instanceof Error ? caughtError.message : String(caughtError);
    return { items: [], error: `Не удалось прочитать корзину: ${message}` };
  }
}

function getItemKey(item) {
  return JSON.stringify([item.productId, item.colorId, item.sizeId]);
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(readCart);
  const { items, error } = cart;

  useEffect(() => {
    if (error) {
      return;
    }

    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch (caughtError) {
      const message =
        caughtError instanceof Error ? caughtError.message : String(caughtError);
      setCart((currentCart) => ({
        ...currentCart,
        error: `Не удалось сохранить корзину: ${message}`,
      }));
    }
  }, [items, error]);

  const addItem = useCallback((item) => {
    setCart((currentCart) => {
      const existingItem = currentCart.items.find(
        (savedItem) => getItemKey(savedItem) === getItemKey(item),
      );

      const nextItems = existingItem
        ? currentCart.items.map((savedItem) =>
            getItemKey(savedItem) === getItemKey(item)
              ? { ...savedItem, quantity: savedItem.quantity + 1 }
              : savedItem,
          )
        : [...currentCart.items, { ...item, quantity: 1 }];

      return { items: nextItems, error: "" };
    });
  }, []);

  const updateQuantity = useCallback((item, quantity) => {
    if (!Number.isInteger(quantity) || quantity < 1) {
      return;
    }

    const itemKey = getItemKey(item);
    setCart((currentCart) => ({
      ...currentCart,
      error: "",
      items: currentCart.items.map((savedItem) =>
        getItemKey(savedItem) === itemKey
          ? { ...savedItem, quantity }
          : savedItem,
      ),
    }));
  }, []);

  const removeItem = useCallback((item) => {
    const itemKey = getItemKey(item);
    setCart((currentCart) => ({
      ...currentCart,
      error: "",
      items: currentCart.items.filter(
        (savedItem) => getItemKey(savedItem) !== itemKey,
      ),
    }));
  }, []);

  const totalQuantity = useMemo(
    () => items.reduce((total, item) => total + item.quantity, 0),
    [items],
  );
  const totalPrice = useMemo(
    () => items.reduce((total, item) => total + item.price * item.quantity, 0),
    [items],
  );

  const value = useMemo(
    () => ({
      items,
      error,
      addItem,
      updateQuantity,
      removeItem,
      totalQuantity,
      totalPrice,
    }),
    [items, error, addItem, updateQuantity, removeItem, totalQuantity, totalPrice],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  return cart;
}
