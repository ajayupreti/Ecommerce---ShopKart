"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
} from "react";

const STORAGE_KEY = "cart";

const CartContext = createContext(null);

// All cart state transitions live here, so adding actions later
// (decrement, clear, set-quantity) is a one-line addition.
function cartReducer(items, action) {
  switch (action.type) {
    case "hydrate":
      return action.items;

    case "add": {
      const product = action.product;
      const existing = items.find((item) => item.id === product.id);
      if (existing) {
        return items.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...items,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          thumbnail: product.thumbnail,
          quantity: 1,
        },
      ];
    }

    case "increment":
      return items.map((item) =>
        item.id === action.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );

    case "decrement":
      // Drop the line when it would fall below 1 (standard cart behavior).
      return items
        .map((item) =>
          item.id === action.id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0);

    case "remove":
      return items.filter((item) => item.id !== action.id);

    default:
      return items;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, []);
  // Skips the mount run of the persist effect so we don't overwrite stored
  // data with the initial empty array before rehydration.
  const firstRun = useRef(true);

  // Rehydrate once on mount (client only).
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) dispatch({ type: "hydrate", items: JSON.parse(stored) });
    } catch {
      // Ignore malformed/unavailable storage; start empty.
    }
  }, []);

  // Persist on every change after mount.
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage may be full or blocked; nothing else to do.
    }
  }, [items]);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const totalPrice = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const value = {
    items,
    addToCart: (product) => dispatch({ type: "add", product }),
    removeFromCart: (id) => dispatch({ type: "remove", id }),
    incrementItem: (id) => dispatch({ type: "increment", id }),
    decrementItem: (id) => dispatch({ type: "decrement", id }),
    totalCount,
    totalPrice,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === null) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
