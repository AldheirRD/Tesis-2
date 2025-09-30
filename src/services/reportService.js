import pool from '../database/db.js';

export const reportService = {
  // Obtener todos los reportes
  async getAllReports() {
    try {
      const query = `
        SELECT r.*, u.first_name, u.last_name, u.email,
               CASE 
                 WHEN r.lat IS NOT NULL AND r.lng IS NOT NULL 
                 THEN CONCAT(r.lat, ', ', r.lng)
                 ELSE r.address
               END as location_display
        FROM reports r
        JOIN users u ON r.author_user_id = u.id
        WHERE r.status = 'OPEN'
        ORDER BY r.created_at DESC
      `;
      const result = await pool.query(query);
      return { success: true, data: result.rows };
    } catch (error) {
      console.error('Error obteniendo reportes:', error);
      return { success: false, error: error.message };
    }
  },

  // Crear reporte de abandono
  async createAbandonReport(reportData) {
    try {
      const { authorUserId, species, size, urgentMedical, title, description, lat, lng, address } = reportData;
      
      const query = `
        INSERT INTO reports (type, author_user_id, species, size, urgent_medical, title, description, lat, lng, address)
        VALUES ('ABANDONO', $1, $2, $3, $4, $5, $6, $7, $8, $9)
        RETURNING *
      `;
      
      const result = await pool.query(query, [authorUserId, species, size, urgentMedical, title, description, lat, lng, address]);
      return { success: true, data: result.rows[0] };
    } catch (error) {
      console.error('Error creando reporte:', error);
      return { success: false, error: error.message };
    }
  },

  // Obtener reportes cercanos
  async getNearbyReports(lat, lng, radiusMeters = 5000) {
    try {
      const query = `
        SELECT r.*, u.first_name, u.last_name,
               earth_distance(ll_to_earth($1, $2), ll_to_earth(r.lat, r.lng)) as distance_meters
        FROM reports r
        JOIN users u ON r.author_user_id = u.id
        WHERE r.status = 'OPEN' 
          AND r.lat IS NOT NULL 
          AND r.lng IS NOT NULL
          AND earth_distance(ll_to_earth($1, $2), ll_to_earth(r.lat, r.lng)) < $3
        ORDER BY distance_meters
      `;
      
      const result = await pool.query(query, [lat, lng, radiusMeters]);
      return { success: true, data: result.rows };
    } catch (error) {
      console.error('Error obteniendo reportes cercanos:', error);
      return { success: false, error: error.message };
    }
  }
};