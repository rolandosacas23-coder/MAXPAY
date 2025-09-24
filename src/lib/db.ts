import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: false, 
});
/*
import pkg from 'pg';
const { Client } = pkg;

const client = new Client({
connectionString: process.env.DATABASE_URL || "postgresql://postgres:123456789@localhost:5432/maxpaylocal"
});

async function testConnection() {
try {
  await client.connect();
  const res = await client.query('SELECT NOW()');
  console.log('✅ Conexión exitosa:', res.rows[0]);
} catch (err) {
  console.error('❌ Error de conexión:', err);
} finally {
  await client.end();
}
}

testConnection();*/

export { pool };