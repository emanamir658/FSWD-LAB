const API_BASE = import.meta.env.VITE_API_URL || '';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  getProducts: () => request('/api/products'),
  getReviews: () => request('/api/reviews'),
  getMe: () => request('/api/me'),
  login: (email, password) =>
    request('/api/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  signup: (fullName, email, password) =>
    request('/api/signup', {
      method: 'POST',
      body: JSON.stringify({ fullName, email, password }),
    }),
  logout: () => request('/api/logout', { method: 'POST' }),
  placeOrder: (payload) =>
    request('/api/orders', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};
