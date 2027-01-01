require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

// ─── Supabase Config ──────────────────────────────────────────────────────────
// exec_sql() can run any SQL, so only the server may call it: use the service_role key here,
// never the anon key, and never ship this key in the app.
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  throw new Error('Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env (see .env.example).');
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });

// ─── pool.query() wrapper — same API as node-postgres ─────────────────────────
// All controllers use: const { rows } = await pool.query(sql, params)
// This wrapper sends SQL via HTTPS to the exec_sql() Postgres function
const pool = {
  async query(text, params = []) {
    const cleanParams = (params || []).map(v => {
      if (v === undefined || v === null) return null;
      if (Array.isArray(v)) {
        if (v.length === 0) return '{}';
        return '{' + v.map(item => item === null ? 'NULL' : `"${String(item).replace(/"/g, '""')}"`).join(',') + '}';
      }
      if (typeof v === 'object' && v !== null) return JSON.stringify(v);
      return String(v);
    });

    const { data, error } = await supabase.rpc('exec_sql', {
      query_text: text,
      query_params: cleanParams,
    });

    if (error) throw new Error(error.message);

    const rows = Array.isArray(data) ? data : [];
    return { rows, rowCount: rows.length };
  },

  async connect() {
    return {
      query: (text, params) => pool.query(text, params),
      release: () => {},
    };
  },
};

// ─── Connect & Verify ─────────────────────────────────────────────────────────
const connectDB = async () => {
  try {
    const { rows } = await pool.query('SELECT NOW() as now, current_database() as db');
    console.log(`✅ PostgreSQL Connected via Supabase HTTPS`);
    console.log(`   Database: ${rows[0].db}`);
    console.log(`   Server time: ${rows[0].now}`);
    console.log(`🔗 ${SUPABASE_URL}`);
  } catch (error) {
    console.error('❌ Supabase connection failed:', error.message);
    if (process.env.NODE_ENV === 'production') process.exit(1);
    console.warn('⚠️  Server will continue without database.');
  }
};

module.exports = { connectDB, pool, supabase };
