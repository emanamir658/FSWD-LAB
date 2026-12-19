// Creates the database (if needed), the tables and the starter data.
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { Client } = require('pg');

async function main() {
  if (!process.env.DATABASE_URL) throw new Error('Create a .env file first (see .env.example).');
  const url = new URL(process.env.DATABASE_URL);
  const dbName = decodeURIComponent(url.pathname.slice(1));

  let client = new Client({ connectionString: url.toString() });
  try {
    await client.connect();
  } catch (err) {
    if (err.code !== '3D000') throw err; // 3D000 = database does not exist
    const adminUrl = new URL(url);
    adminUrl.pathname = '/postgres';
    const admin = new Client({ connectionString: adminUrl.toString() });
    await admin.connect();
    await admin.query(`CREATE DATABASE "${dbName.replace(/"/g, '""')}"`);
    await admin.end();
    console.log(`Created database "${dbName}".`);
    client = new Client({ connectionString: url.toString() });
    await client.connect();
  }

  await client.query(fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8'));
  await client.end();
  console.log('Database is ready.');
}

main().catch((err) => {
  console.error('Setup failed:', err.message || err.code);
  process.exit(1);
});
