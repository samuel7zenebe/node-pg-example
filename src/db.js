const { Pool } = require('pg');
const dotenv = require('dotenv');

dotenv.config();

const sslMode = (process.env.PGSSLMODE || '').toLowerCase();
const ssl = sslMode === 'require' || sslMode === 'prefer'
  ? { rejectUnauthorized: false }
  : false;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl,
});

const query = (text, params) => pool.query(text, params);

module.exports = { pool, query };
