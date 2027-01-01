const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');

if (!process.env.DATABASE_URL) {
  console.error('❌ Set DATABASE_URL first (see 4bitlabs-backend/.env.example).');
  process.exit(1);
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

async function runSchema() {
  const schemaPath = path.join(__dirname, '../4bitlabs-backend/src/config/schema.sql');
  const sql = fs.readFileSync(schemaPath, 'utf8');

  console.log('Connecting to Supabase...');
  const client = await pool.connect();
  console.log('Connected!');

  try {
    console.log('Running schema.sql...');
    await client.query(sql);
    console.log('✅ Schema applied successfully! All tables created.');

    // Verify tables
    const { rows } = await client.query(`
      SELECT tablename FROM pg_tables WHERE schemaname = 'public' ORDER BY tablename;
    `);
    console.log('\n📋 Tables in database:');
    rows.forEach(r => console.log('  -', r.tablename));
  } catch (err) {
    console.error('❌ Schema error:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

runSchema();
