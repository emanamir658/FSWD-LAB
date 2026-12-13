import { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { PRODUCTS } from '../data/storeData';

const StoreContext = createContext(null);

const STORAGE_KEYS = {
  CART: 'shopzone_cart',
  USER: 'shopzone_user',
  USERS_DB: 'shopzone_users_db',
  ORDERS: 'shopzone_orders',
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() =>
    readStorage(STORAGE_KEYS.CART, [{ ...PRODUCTS[0], quantity: 1 }])
  );
  const [user, setUser] = useState(() => readStorage(STORAGE_KEYS.USER, null));
  const [usersDb, setUsersDb] = useState(() =>
    readStorage(STORAGE_KEYS.USERS_DB, [])
  );
  const [orders, setOrders] = useState(() =>
    readStorage(STORAGE_KEYS.ORDERS, [])
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USERS_DB, JSON.stringify(usersDb));
  }, [usersDb]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId, quantity) => {
    const parsed = Math.max(1, Number(quantity) || 1);
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity: parsed } : item
      )
    );
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const clearCart = () => setCart([]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const login = (email, password) => {
    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail || !password) {
      return { ok: false, message: 'Please enter both email and password.' };
    }
    const found = usersDb.find((u) => u.email === trimmedEmail);
    if (found && found.password !== password) {
      return { ok: false, message: 'Incorrect password. Please try again.' };
    }
    const loggedInUser = found
      ? { name: found.name, email: found.email }
      : { name: trimmedEmail.split('@')[0], email: trimmedEmail };
    setUser(loggedInUser);
    return { ok: true, message: `Welcome back, ${loggedInUser.name}!` };
  };

  const signup = (name, email, password) => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedName || !trimmedEmail || !password) {
      return { ok: false, message: 'All fields are required.' };
    }
    if (usersDb.some((u) => u.email === trimmedEmail)) {
      return {
        ok: false,
        message: 'An account with this email already exists.',
      };
    }
    const newUser = { name: trimmedName, email: trimmedEmail, password };
    setUsersDb((prev) => [...prev, newUser]);
    setUser({ name: trimmedName, email: trimmedEmail });
    return { ok: true, message: `Account created! Welcome, ${trimmedName}.` };
  };

  const logout = () => setUser(null);

  const placeOrder = ({ fullName, address, paymentMethod }) => {
    if (cart.length === 0) {
      return { ok: false, message: 'Your cart is empty.' };
    }
    if (!fullName.trim() || !address.trim()) {
      return {
        ok: false,
        message: 'Please provide your full name and delivery address.',
      };
    }
    const newOrder = {
      id: Date.now(),
      fullName: fullName.trim(),
      address: address.trim(),
      paymentMethod,
      items: cart,
      total: cartTotal,
      createdAt: new Date().toLocaleString(),
    };
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return {
      ok: true,
      order: newOrder,
      message: `Order #${newOrder.id} placed successfully!`,
    };
  };

  const value = {
    cart,
    cartCount,
    cartTotal,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    user,
    login,
    signup,
    logout,
    orders,
    placeOrder,
  };

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
