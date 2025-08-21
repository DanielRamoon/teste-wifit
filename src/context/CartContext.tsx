import { createContext, useContext, useState, useMemo } from "react";
import type { ReactNode } from "react";
import type { Movie, CartItem, CartContextType } from "../types";

interface CartProviderProps {
  children: ReactNode;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  const addToCart = (movie: Movie) => {
    setItems((prev) => {
      const existingItem = prev.find((item) => item.id === movie.id);
      if (existingItem) {
        return prev.map((item) =>
          item.id === movie.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...movie, quantity: 1 }];
    });
  };

  const removeFromCart = (movieId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== movieId));
  };

  const clearCart = () => setItems([]);

  const totalPrice = useMemo(() => {
    return () =>
      items.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [items]);

  const value: CartContextType = {
    items,
    addToCart,
    removeFromCart,
    clearCart,
    totalPrice,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart deve ser usado dentro de um CartProvider");
  }
  return context;
};
