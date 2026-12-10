import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

export type CartItem = { shop: string; amount: number; quantity: number };

const CartContext = createContext<{
  items: CartItem[];
  addItems: (items: CartItem[]) => void;
  changeQuantity: (shop: string, amount: number, change: number) => void;
} | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  function addItems(newItems: CartItem[]) {
    setItems((current) => {
      const next = [...current];
      for (const item of newItems) {
        const index = next.findIndex((entry) => entry.shop === item.shop && entry.amount === item.amount);
        if (index === -1) next.push(item);
        else next[index] = { ...next[index], quantity: next[index].quantity + item.quantity };
      }
      return next;
    });
  }

  function changeQuantity(shop: string, amount: number, change: number) {
    setItems((current) => current
      .map((item) => item.shop === shop && item.amount === amount
        ? { ...item, quantity: Math.max(0, item.quantity + change) }
        : item)
      .filter((item) => item.quantity > 0));
  }

  return <CartContext.Provider value={{ items, addItems, changeQuantity }}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("useCart must be used within CartProvider");
  return cart;
}

export function cartTotal(items: CartItem[]) {
  return items.reduce((total, item) => total + Math.round(item.amount * 100) * item.quantity, 0) / 100;
}
