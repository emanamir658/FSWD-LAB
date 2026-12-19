CREATE TABLE IF NOT EXISTS users (
  id            SERIAL PRIMARY KEY,
  full_name     VARCHAR(100) NOT NULL,
  email         VARCHAR(255) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS products (
  id        SERIAL PRIMARY KEY,
  name      VARCHAR(150) NOT NULL UNIQUE,
  price     INTEGER NOT NULL CHECK (price >= 0),   -- whole rupees
  image_url TEXT NOT NULL,
  alt_text  VARCHAR(150) NOT NULL
);

CREATE TABLE IF NOT EXISTS reviews (
  id            SERIAL PRIMARY KEY,
  customer_name VARCHAR(100) NOT NULL UNIQUE,
  rating        SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment       TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS orders (
  id             SERIAL PRIMARY KEY,
  user_id        INTEGER REFERENCES users(id) ON DELETE SET NULL,  -- NULL = guest
  full_name      VARCHAR(100) NOT NULL,
  address        TEXT NOT NULL,
  payment_method VARCHAR(30) NOT NULL CHECK (payment_method IN ('Cash on Delivery', 'Credit / Debit Card')),
  total          INTEGER NOT NULL CHECK (total >= 0),
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS order_items (
  id         SERIAL PRIMARY KEY,
  order_id   INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id INTEGER NOT NULL REFERENCES products(id),
  quantity   INTEGER NOT NULL CHECK (quantity > 0),
  unit_price INTEGER NOT NULL CHECK (unit_price >= 0)
);

-- Login sessions (used by connect-pg-simple)
CREATE TABLE IF NOT EXISTS session (
  sid    VARCHAR NOT NULL PRIMARY KEY,
  sess   JSON NOT NULL,
  expire TIMESTAMP(6) NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_session_expire ON session (expire);

-- Starter data (safe to run again)
INSERT INTO products (name, price, image_url, alt_text) VALUES
  ('Wireless Headphones', 4500, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500', 'Headphones'),
  ('Classic Watch',       3200, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500', 'Watch'),
  ('Sport Shoes',         5000, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', 'Shoes'),
  ('Digital Camera',      8500, 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500', 'Camera')
ON CONFLICT (name) DO NOTHING;

INSERT INTO reviews (customer_name, rating, comment) VALUES
  ('Ali Ahmed',   5, 'Great products and a smooth shopping experience!'),
  ('Sarah Khan',  5, 'Beautiful quality and reasonable prices.'),
  ('Hamza Malik', 4, 'Good collection. I would shop here again.')
ON CONFLICT (customer_name) DO NOTHING;
