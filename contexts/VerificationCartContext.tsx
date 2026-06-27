// contexts/VerificationCartContext.tsx
import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";

export type VerificationCartItem = {
  id: string;          
  name: string;
  desc: string;
  price: string;
  type: "verification";
  category?: string;
};

type VerificationCartContextType = {
  cartItems: VerificationCartItem[];
  addItem: (item: VerificationCartItem) => { success: boolean; message?: string };
  removeItem: (id: string) => void;           
  clearCart: () => void;
  getTotalPrice: () => number;
  totalItems: number;
}

const VerificationCartContext = createContext<VerificationCartContextType | undefined>(undefined);

export const VerificationCartProvider = ({ children }: { children: ReactNode }) => {

  const [cartItems, setCartItems] = useState<VerificationCartItem[]>([]);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("verification_cart");
    if (saved) {
      setCartItems(JSON.parse(saved));
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("verification_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const addItem = (item: VerificationCartItem) => {
    const existing = cartItems.find(cartItem => cartItem.id === item.id);

    if (existing) {
      return {
        success: false,
        message: `${item.name} is already in your cart`
      };
    }

    setCartItems(prev => [...prev, item]);
    return { success: true };
  };

  const removeItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => setCartItems([]);

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + Number(item.price || 0), 0);
  };

  const totalItems = cartItems.length;

  return (
    <VerificationCartContext.Provider value={{
      cartItems,
      addItem,
      removeItem,
      clearCart,
      getTotalPrice,
      totalItems,
    }}>
      {children}
    </VerificationCartContext.Provider>
  );
};

export const useVerificationCart = () => {
  const context = useContext(VerificationCartContext);
  if (context === undefined) {
    throw new Error('useVerificationCart must be used within a VerificationCartProvider');
  }
  return context;
};