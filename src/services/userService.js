import pool from '../database/db.js';

export const userService = {
  // Obtener todos los usuarios
  async getAllUsers() {
    try {
      const query = `
        SELECT u.id, u.email, u.first_name, u.last_name, r.name as role_name, r.code as role_code
        FROM users u
        JOIN roles r ON u.role_id = r.id
        ORDER BY u.created_at DESC
      `;
      const result = await pool.query(query);
      return { success: true, data: result.rows };
    } catch (error) {
      console.error('Error obteniendo usuarios:', error);
      return { success: false, error: error.message };
    }
  },

  // Crear nuevo usuario
  async createUser(userData) {
    try {
      const { email, password, firstName, lastName, roleCode, district } = userData;
      
      const query = `
        INSERT INTO users (role_id, email, password_hash, first_name, last_name, district)
        SELECT r.id, $1, crypt($2, gen_salt('bf')), $3, $4, $5
        FROM roles r WHERE r.code = $6
        RETURNING id, email, first_name, last_name
      `;
      
      const result = await pool.query(query, [email, password, firstName, lastName, district, roleCode]);
      return { success: true, data: result.rows[0] };
    } catch (error) {
      console.error('Error creando usuario:', error);
      return { success: false, error: error.message };
    }
  },

  // Autenticar usuario
  async authenticateUser(email, password) {
    try {
      const query = `
        SELECT u.id, u.email, u.first_name, u.last_name, r.code as role, r.name as role_name
        FROM users u
        JOIN roles r ON u.role_id = r.id
        WHERE u.email = $1 AND u.password_hash = crypt($2, u.password_hash)
      `;
      
      const result = await pool.query(query, [email, password]);
      
      if (result.rows.length > 0) {
        return { success: true, data: result.rows[0] };
      } else {
        return { success: false, error: 'Credenciales inválidas' };
      }
    } catch (error) {
      console.error('Error autenticando usuario:', error);
      return { success: false, error: error.message };
    }
  }
};