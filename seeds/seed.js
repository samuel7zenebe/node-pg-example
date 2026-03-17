const { query, pool } = require('../src/db');

const sampleItems = [
  { name: 'First item', description: 'A starter record' },
  { name: 'Second item', description: 'Another example' },
  { name: 'Todo: buy milk', description: 'Remember the groceries' },
];

async function ensureTable() {
  const createSql = 'CREATE TABLE IF NOT EXISTS items (id SERIAL PRIMARY KEY, name TEXT NOT NULL, description TEXT, created_at TIMESTAMPTZ DEFAULT NOW());';
  await query(createSql);
}

async function seed() {
  await ensureTable();
  await query('TRUNCATE items RESTART IDENTITY;');
  for (const item of sampleItems) {
    await query('INSERT INTO items (name, description) VALUES ($1, $2);', [item.name, item.description]);
  }
  console.log('Seeded ' + sampleItems.length + ' items.');
}

seed()
  .catch((err) => {
    console.error('Seeding failed:', err);
    process.exitCode = 1;
  })
  .finally(() => pool.end());




