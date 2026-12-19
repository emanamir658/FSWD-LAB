import { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { PRODUCTS as FALLBACK_PRODUCTS, REVIEWS as FALLBACK_REVIEWS } from '../data/storeData';
import { api } from '../api/client';

const StoreContext = createContext(null);

const STORAGE_KEYS = {
  CART: 'shopzone_cart',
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

function normalizeProduct(p) {
  return {
    id: p.id,
    name: p.name,
    price: Number(p.price),
    image: p.image_url || p.image,
    alt: p.alt_text || p.alt || p.name,
  };
}

function normalizeReview(r, idx) {
  return {
    id: r.id ?? idx + 1,
    author: r.customer_name || r.author,
    rating: Number(r.rating),
    comment: r.comment,
  };
}

function normalizeUser(u) {
  if (!u) return null;
  return {
    id: u.id,
    name: u.fullName || u.name,
    fullName: u.fullName || u.name,
    email: u.email,
  };
}

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(FALLBACK_PRODUCTS);
  const [reviews, setReviews] = useState(FALLBACK_REVIEWS);
  const [cart, setCart] = useState(() =>
    readStorage(STORAGE_KEYS.CART, [{ ...FALLBACK_PRODUCTS[0], quantity: 1 }])
  );
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState(() =>
    readStorage(STORAGE_KEYS.ORDERS, [])
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    let active = true;

    api.getProducts()
      .then((rows) => {
        if (active && Array.isArray(rows) && rows.length > 0) {
          setProducts(rows.map(normalizeProduct));
        }
      })
      .catch(() => {});

    api.getReviews()
      .then((rows) => {
        if (active && Array.isArray(rows) && rows.length > 0) {
          setReviews(rows.map(normalizeReview));
        }
      })
      .catch(() => {});

    api.getMe()
      .then((data) => {
        if (active) {
          setUser(normalizeUser(data.user));
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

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

  const login = async (email, password) => {
    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail || !password) {
      return { ok: false, message: 'Please enter both email and password.' };
    }
    try {
      const data = await api.login(trimmedEmail, password);
      const loggedInUser = normalizeUser(data.user);
      setUser(loggedInUser);
      return { ok: true, message: `Welcome back, ${loggedInUser.name}!` };
    } catch (err) {
      return { ok: false, message: err.message };
    }
  };

  const signup = async (name, email, password) => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedName || !trimmedEmail || !password) {
      return { ok: false, message: 'All fields are required.' };
    }
    try {
      const data = await api.signup(trimmedName, trimmedEmail, password);
      const newUser = normalizeUser(data.user);
      setUser(newUser);
      return { ok: true, message: `Account created! Welcome, ${newUser.name}.` };
    } catch (err) {
      return { ok: false, message: err.message };
    }
  };

  const logout = async () => {
    try {
      await api.logout();
    } finally {
      setUser(null);
    }
  };

  const placeOrder = async ({ fullName, address, paymentMethod }) => {
    if (cart.length === 0) {
      return { ok: false, message: 'Your cart is empty.' };
    }
    if (!fullName.trim() || !address.trim()) {
      return {
        ok: false,
        message: 'Please provide your full name and delivery address.',
      };
    }
    try {
      const data = await api.placeOrder({
        fullName: fullName.trim(),
        address: address.trim(),
        paymentMethod,
        items: cart.map((item) => ({
          productId: item.id,
          quantity: item.quantity,
        })),
      });
      const newOrder = {
        id: data.orderId,
        fullName: fullName.trim(),
        address: address.trim(),
        paymentMethod,
        items: cart,
        total: data.total,
        createdAt: new Date().toLocaleString(),
      };
      setOrders((prev) => [newOrder, ...prev]);
      clearCart();
      return {
        ok: true,
        order: newOrder,
        message: `Order #${newOrder.id} placed successfully!`,
      };
    } catch (err) {
      return { ok: false, message: err.message };
    }
  };

  const value = {
    products,
    reviews,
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
