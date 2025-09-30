import pkg from 'pg';
import dotenv from 'dotenv';

// Cargar variables de entorno
dotenv.config();

const { Pool } = pkg;

// Configuración de conexión
const pool = new Pool({
  host: process.env.VITE_DB_HOST || 'localhost',
  port: process.env.VITE_DB_PORT || 5432,
  database: process.env.VITE_DB_NAME || 'pawConnection',
  user: process.env.VITE_DB_USER || 'postgres',
  password: process.env.VITE_DB_PASSWORD,
});

async function testConnection() {
  try {
    console.log('🔄 Intentando conectar a PostgreSQL...');
    console.log(`Host: ${process.env.VITE_DB_HOST}`);
    console.log(`Port: ${process.env.VITE_DB_PORT}`);
    console.log(`Database: ${process.env.VITE_DB_NAME}`);
    console.log(`User: ${process.env.VITE_DB_USER}`);
    
    const client = await pool.connect();
    console.log('✅ ¡Conexión exitosa!');
    
    // Probar consulta
    const result = await client.query('SELECT COUNT(*) as total_users FROM users');
    console.log(`👥 Total de usuarios en la BD: ${result.rows[0].total_users}`);
    
    // Mostrar usuarios demo
    const users = await client.query('SELECT email, first_name, last_name FROM users LIMIT 3');
    console.log('📋 Usuarios de ejemplo:');
    users.rows.forEach(user => {
      console.log(`  - ${user.email} (${user.first_name} ${user.last_name})`);
    });
    
    client.release();
    console.log('🎉 ¡Todo funciona correctamente!');
    
  } catch (err) {
    console.error('❌ Error de conexión:', err.message);
    console.log('\n💡 Posibles soluciones:');
    console.log('1. Verifica que PostgreSQL esté corriendo');
    console.log('2. Verifica tu contraseña en el archivo .env');
    console.log('3. Verifica que la base de datos "pawConnection" exista');
  } finally {
    await pool.end();
  }
}

testConnection();