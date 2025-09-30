import pkg from 'pg';
const { Pool } = pkg;

const pool = new Pool({
  host: import.meta.env.VITE_DB_HOST,
  port: import.meta.env.VITE_DB_PORT,
  database: import.meta.env.VITE_DB_NAME,
  user: import.meta.env.VITE_DB_USER,
  password: import.meta.env.VITE_DB_PASSWORD,
});

// Función para probar la conexión
export const testConnection = async () => {
  try {
    const client = await pool.connect();
    const result = await client.query('SELECT NOW()');
    client.release();
    console.log('✅ Conexión exitosa a PostgreSQL:', result.rows[0]);
    return true;
  } catch (err) {
    console.error('❌ Error conectando a PostgreSQL:', err);
    return false;
  }
};

export default pool;