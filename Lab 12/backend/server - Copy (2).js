const path = require('path');
const express = require('express');
const session = require('express-session');
const PgSession = require('connect-pg-simple')(session);
const bcrypt = require('bcryptjs');
const pool = require('./db');

if (!process.env.SESSION_SECRET) {
  console.error('SESSION_SECRET is missing in .env');
  process.exit(1);
}

const app = express();
app.use(express.json({ limit: '20kb' }));
app.use(session({
  store: new PgSession({ pool }),
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', maxAge: 7 * 24 * 60 * 60 * 1000 }
}));
app.use(express.static(path.join(__dirname, 'public')));

const text = (v) => (typeof v === 'string' ? v.trim() : '');
const fail = (res, status, error) => res.status(status).json({ error });

// Start a fresh session on login (prevents session fixation)
function signIn(req, user) {
  return new Promise((resolve, reject) => {
    req.session.regenerate((err) => {
      if (err) return reject(err);
      req.session.user = { id: user.id, fullName: user.full_name, email: user.email };
      req.session.save((e) => (e ? reject(e) : resolve()));
    });
  });
}

app.get('/api/products', async (req, res) => {
  const { rows } = await pool.query('SELECT id, name, price, image_url, alt_text FROM products ORDER BY id');
  res.json(rows);
});

app.get('/api/reviews', async (req, res) => {
  const { rows } = await pool.query('SELECT customer_name, rating, comment FROM reviews ORDER BY id');
  res.json(rows);
});

app.post('/api/signup', async (req, res) => {
  const fullName = text(req.body?.fullName);
  const email = text(req.body?.email).toLowerCase();
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (!fullName || fullName.length > 100) return fail(res, 400, 'Enter your name (up to 100 characters).');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 255) return fail(res, 400, 'Enter a valid email address.');
  if (password.length < 8 || Buffer.byteLength(password) > 72) return fail(res, 400, 'Password must be 8 to 72 characters.');

  const hash = await bcrypt.hash(password, 12);
  const { rows } = await pool.query(
    `INSERT INTO users (full_name, email, password_hash) VALUES ($1, $2, $3)
     ON CONFLICT (email) DO NOTHING RETURNING id, full_name, email`,
    [fullName, email, hash]
  );
  if (!rows.length) return fail(res, 409, 'An account with this email already exists.');

  await signIn(req, rows[0]);
  res.status(201).json({ user: req.session.user });
});

app.post('/api/login', async (req, res) => {
  const email = text(req.body?.email).toLowerCase();
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  const { rows } = await pool.query('SELECT * FROM users WHERE email = $1', [email]);

  if (!rows.length || !(await bcrypt.compare(password, rows[0].password_hash))) {
    return fail(res, 401, 'Wrong email or password.');
  }
  await signIn(req, rows[0]);
  res.json({ user: req.session.user });
});

app.post('/api/logout', (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie('connect.sid').json({ ok: true });
  });
});

app.get('/api/me', (req, res) => res.json({ user: req.session.user || null }));

app.post('/api/orders', async (req, res) => {
  const fullName = text(req.body?.fullName);
  const address = text(req.body?.address);
  const paymentMethod = text(req.body?.paymentMethod);
  const items = req.body?.items;

  if (!fullName || fullName.length > 100) return fail(res, 400, 'Enter your name.');
  if (!address || address.length > 500) return fail(res, 400, 'Enter your delivery address (up to 500 characters).');
  if (!['Cash on Delivery', 'Credit / Debit Card'].includes(paymentMethod)) return fail(res, 400, 'Choose a payment method.');

  const validItems = Array.isArray(items) && items.length > 0 && items.length <= 50 &&
    items.every((i) => Number.isInteger(i?.productId) && i.productId > 0 && i.productId < 2147483647 &&
      Number.isInteger(i.quantity) && i.quantity >= 1 && i.quantity <= 99) &&
    new Set(items.map((i) => i.productId)).size === items.length;
  if (!validItems) return fail(res, 400, 'Your cart is empty or invalid (1 to 99 of each item).');

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // Prices always come from the database, never from the browser
    const { rows } = await client.query('SELECT id, price FROM products WHERE id = ANY($1::int[])',
      [items.map((i) => i.productId)]);
    const prices = new Map(rows.map((r) => [r.id, r.price]));
    if (prices.size !== items.length) {
      await client.query('ROLLBACK');
      return fail(res, 400, 'A product in your cart no longer exists.');
    }
    const total = items.reduce((sum, i) => sum + prices.get(i.productId) * i.quantity, 0);

    const order = await client.query(
      `INSERT INTO orders (user_id, full_name, address, payment_method, total)
       VALUES ($1, $2, $3, $4, $5) RETURNING id`,
      [req.session.user?.id ?? null, fullName, address, paymentMethod, total]
    );
    for (const i of items) {
      await client.query(
        'INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES ($1, $2, $3, $4)',
        [order.rows[0].id, i.productId, i.quantity, prices.get(i.productId)]
      );
    }
    await client.query('COMMIT');
    res.status(201).json({ orderId: order.rows[0].id, total });
  } catch (err) {
    await client.query('ROLLBACK').catch(() => {});
    throw err;
  } finally {
    client.release();
  }
});

app.use('/api', (req, res) => fail(res, 404, 'Not found.'));

app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || 500;
  fail(res, status, status < 500 ? 'Invalid request.' : 'Server error. Please try again.');
});

const PORT = process.env.PORT || 3000;
pool.query('SELECT 1 FROM products LIMIT 1')
  .then(() => app.listen(PORT, () => console.log(`ShopZone running at http://localhost:${PORT}`)))
  .catch((err) => {
    console.error('Cannot use the database:', err.message || err.code);
    console.error('Check that PostgreSQL is running, check .env, then run: npm run db:setup');
    process.exit(1);
  });
