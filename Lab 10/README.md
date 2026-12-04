# ShopZone (Node.js + Express + PostgreSQL)

## Requirements
- Node.js 18 or newer: https://nodejs.org
- PostgreSQL: https://www.postgresql.org/download/ (remember the password you set during install)

## Run it
1. Unzip, then open a terminal inside the `shopzone` folder.
2. Install packages: `npm install`
3. Copy `.env.example` to `.env`
   - Windows: `copy .env.example .env`
   - Mac/Linux: `cp .env.example .env`
4. Edit `.env`: put your PostgreSQL password in `DATABASE_URL` and change `SESSION_SECRET`.
5. Create the database and tables: `npm run db:setup`
6. Start: `npm start`, then open http://localhost:3000

Do not open `index.html` by double-clicking it. The site must be served by the server.

## View your data (pgAdmin Query Tool or psql, database `shopzone`)
    SELECT id, full_name, email, created_at FROM users;
    SELECT * FROM orders ORDER BY id DESC;
    SELECT * FROM order_items;

## Change a product price
    UPDATE products SET price = 4000 WHERE name = 'Wireless Headphones';

## Files
- `server.js` - API (products, reviews, signup, login, orders)
- `db.js` - PostgreSQL connection
- `db/schema.sql`, `db/setup.js` - tables and starter data
- `public/` - website (HTML, CSS, JavaScript)

## Before putting it online
- Use HTTPS and add `secure: true` to the session cookie (behind a proxy, also set `app.set('trust proxy', 1)`).
- Add rate limiting to login and signup.
- Card payment only records the choice. No money is charged; a payment gateway is needed.
- The three reviews are the sample ones from the original page. Replace them with real ones.
