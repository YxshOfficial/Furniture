import { createContext, useContext, useMemo, useReducer, useEffect } from 'react';
import { storage } from '@/services/storage';

const CartContext = createContext(null);
const KEY = 'ah_cart';

const init = () => storage.get(KEY, []);

function reducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const { product, qty = 1, color } = action;
      const existing = state.find(
        (i) => i.id === product.id && i.color === color
      );
      if (existing) {
        return state.map((i) =>
          i.id === product.id && i.color === color
            ? { ...i, qty: i.qty + qty }
            : i
        );
      }
      return [
        ...state,
        {
          id: product.id,
          name: product.name,
          slug: product.slug,
          price: product.price,
          image: product.images[0],
          color: color || product.colors?.[0]?.name || null,
          qty,
        },
      ];
    }
    case 'REMOVE':
      return state.filter((i) => !(i.id === action.id && i.color === action.color));
    case 'SET_QTY':
      return state.map((i) =>
        i.id === action.id && i.color === action.color
          ? { ...i, qty: Math.max(1, action.qty) }
          : i
      );
    case 'CLEAR':
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, undefined, init);

  useEffect(() => storage.set(KEY, items), [items]);

  const value = useMemo(() => {
    const count = items.reduce((n, i) => n + i.qty, 0);
    const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
    const shipping = subtotal > 499 || subtotal === 0 ? 0 : 49;
    return {
      items,
      count,
      subtotal,
      shipping,
      total: subtotal + shipping,
      addToCart: (product, opts = {}) => dispatch({ type: 'ADD', product, ...opts }),
      removeFromCart: (id, color) => dispatch({ type: 'REMOVE', id, color }),
      setQty: (id, color, qty) => dispatch({ type: 'SET_QTY', id, color, qty }),
      clearCart: () => dispatch({ type: 'CLEAR' }),
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
