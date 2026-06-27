import React, { createContext, useContext, useReducer, useEffect } from 'react';
import type { ReactNode } from 'react';
import { safeLocalStorage } from '../lib/localStorage';
import { frontendErrorHandler } from '../lib/frontendErrorHandler';

export interface CartItem {
  sku: string;
  reward_id: string;
  offer_id: string;
  product_name: string;
  brand: string;
  image: string;
  amount: string;
  quantity: number;
  denomination_type: string;
  denomination_min: string;
  denomination_max: string;
  customer_discounts: string;
  bg?: string;
}

interface CartState {
  items: CartItem[];
  totalItems: number;
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: CartItem }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { sku: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'LOAD_CART'; payload: CartState };

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_ITEM': {
      // Check if the same reward (SKU) already exists with any amount
      const existingRewardIndex = state.items.findIndex(item =>
        item.sku === action.payload.sku
      );

      if (existingRewardIndex >= 0) {
        // Check if it's the same amount
        const existingItem = state.items[existingRewardIndex];
        if (existingItem.amount === action.payload.amount) {
          // Update existing item quantity
          const updatedItems = [...state.items];
          updatedItems[existingRewardIndex] = {
            ...updatedItems[existingRewardIndex],
            quantity: updatedItems[existingRewardIndex].quantity + action.payload.quantity
          };

          return {
            ...state,
            items: updatedItems,
            totalItems: state.totalItems + action.payload.quantity
          };
        } else {
          // Same reward but different amount - don't add, return current state
          return state;
        }
      } else {
        // Add new item
        return {
          ...state,
          items: [...state.items, action.payload],
          totalItems: state.totalItems + action.payload.quantity
        };
      }
    }

    case 'REMOVE_ITEM': {
      const itemToRemove = state.items.find(item => item.sku === action.payload);
      const updatedItems = state.items.filter(item => item.sku !== action.payload);

      return {
        ...state,
        items: updatedItems,
        totalItems: state.totalItems - (itemToRemove?.quantity || 0)
      };
    }

    case 'UPDATE_QUANTITY': {
      const updatedItems = state.items.map(item =>
        item.sku === action.payload.sku
          ? { ...item, quantity: action.payload.quantity }
          : item
      );

      const newTotalItems = updatedItems.reduce((total, item) => total + item.quantity, 0);

      return {
        ...state,
        items: updatedItems,
        totalItems: newTotalItems
      };
    }

    case 'CLEAR_CART':
      return {
        items: [],
        totalItems: 0
      };

    case 'LOAD_CART':
      return action.payload;

    default:
      return state;
  }
};

interface CartContextType {
  state: CartState;
  addItem: (item: CartItem) => { success: boolean; message?: string };
  removeItem: (sku: string) => void;
  updateQuantity: (sku: string, quantity: number) => void;
  clearCart: () => void;
  isInCart: (sku: string, amount?: string) => boolean;
  clearLocalStorage: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  // Initialize with empty state to match server-side rendering
  const initialState: CartState = {
    items: [],
    totalItems: 0
  };

  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Load saved cart from localStorage on mount (client-side only)
  useEffect(() => {
    const savedCart = safeLocalStorage.getItem('nabu-cart');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        dispatch({ type: 'LOAD_CART', payload: parsedCart });
      } catch (error) {
        console.error('Error parsing cart from localStorage:', error);
      }
    }
  }, []);

  // Save cart state to localStorage whenever it changes
  useEffect(() => {
    // Only save if we have items or if we've explicitly cleared it (to avoid overwriting with empty state on initial load)
    // However, since we load on mount, we should be careful not to overwrite immediately if state is empty but storage has data
    // The LOAD_CART action will trigger this effect, so it should be fine.
    // We just need to make sure we don't save the initial empty state over the existing storage before loading.
    // But since useEffect runs after render, and the load effect also runs after render, there's a race condition or overwrite risk.
    // Actually, we should only save if the state has been initialized/loaded.
    // A simple way is to check if state is different from initial empty state, OR if we add a flag.
    // But standard practice is usually fine if we trust the load happens fast.
    // Let's stick to the simple save for now, but we might overwrite if we are not careful.
    // Wait, if we initialize empty, this effect runs and saves empty to local storage!
    // We need to prevent saving the initial empty state.

    // Better approach: Don't save on the very first render if it's empty? 
    // Or maybe we can rely on the fact that we want to persist changes.
    // If we load data, state updates, this effect runs, saves data (same data).
    // If we have no data, state is empty, this effect runs, saves empty.

    // To avoid wiping storage on first load:
    // We can use a ref to track if we have loaded.
  }, [state]);

  // Actually, let's implement the save effect properly to avoid overwriting on mount
  const isLoaded = React.useRef(false);

  useEffect(() => {
    if (isLoaded.current) {
      safeLocalStorage.setItem('nabu-cart', JSON.stringify(state));
    } else {
      isLoaded.current = true;
    }
  }, [state]);

  const addItem = (item: CartItem) => {
    try {
      // Check if the same reward already exists with different amount
      const existingReward = state.items.find(cartItem => cartItem.sku === item.sku);

      if (existingReward && existingReward.amount !== item.amount) {
        return {
          success: false,
          message: `This reward is already in your bag with a different amount (₹${existingReward.amount}). Please remove it first to add with a different amount.`
        };
      }

      dispatch({ type: 'ADD_ITEM', payload: item });
      return { success: true };
    } catch (error) {
      frontendErrorHandler.handleGenericError(
        error instanceof Error ? error : new Error('Failed to add item to cart'),
        { module: 'cart-context', operation: 'add-item' }
      );
      return { success: false, message: 'Failed to add item to cart' };
    }
  };

  const removeItem = (sku: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: sku });
  };

  const updateQuantity = (sku: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(sku);
    } else {
      dispatch({ type: 'UPDATE_QUANTITY', payload: { sku, quantity } });
    }
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
    // Also clear from localStorage
    safeLocalStorage.removeItem('nabu-cart');
  };

  const isInCart = (sku: string, amount?: string) => {
    if (amount) {
      return state.items.some(item => item.sku === sku && item.amount === amount);
    }
    return state.items.some(item => item.sku === sku);
  };

  const clearLocalStorage = () => {
    safeLocalStorage.removeItem('nabu-cart');
  };

  return (
    <CartContext.Provider value={{
      state,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      isInCart,
      clearLocalStorage
    }}>
      {children}
    </CartContext.Provider>
  );
};
