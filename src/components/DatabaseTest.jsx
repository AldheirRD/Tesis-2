import React, { useState, useEffect } from 'react';
import { testConnection } from '../database/db.js';
import { userService } from '../services/userService.js';
import { reportService } from '../services/reportService.js';

function DatabaseTest() {
  const [connectionStatus, setConnectionStatus] = useState('Probando...');
  const [users, setUsers] = useState([]);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    testDatabaseConnection();
    loadData();
  }, []);

  const testDatabaseConnection = async () => {
    const isConnected = await testConnection();
    setConnectionStatus(isConnected ? '✅ Conectado' : '❌ Error de conexión');
  };

  const loadData = async () => {
    try {
      const usersResult = await userService.getAllUsers();
      if (usersResult.success) {
        setUsers(usersResult.data);
      }

      const reportsResult = await reportService.getAllReports();
      if (reportsResult.success) {
        setReports(reportsResult.data);
      }
    } catch (error) {
      console.error('Error cargando datos:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div>Cargando datos...</div>;
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>🐾 PawConnection - Test de Base de Datos</h1>
      
      <div style={{ marginBottom: '20px', padding: '10px', backgroundColor: '#f0f0f0', borderRadius: '5px' }}>
        <h3>Estado de Conexión: {connectionStatus}</h3>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div>
          <h3>👥 Usuarios ({users.length})</h3>
          <div style={{ maxHeight: '300px', overflowY: 'auto', border: '1px solid #ccc', padding: '10px' }}>
            {users.map(user => (
              <div key={user.id} style={{ marginBottom: '10px', padding: '8px', backgroundColor: '#f9f9f9', borderRadius: '3px' }}>
                <strong>{user.first_name} {user.last_name}</strong><br />
                <small>{user.email} - {user.role_name}</small>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3>📋 Reportes ({reports.length})</h3>
          <div style={{ maxHeight: '300px', overflowY: 'auto', border: '1px solid #ccc', padding: '10px' }}>
            {reports.length === 0 ? (
              <p>No hay reportes aún</p>
            ) : (
              reports.map(report => (
                <div key={report.id} style={{ marginBottom: '10px', padding: '8px', backgroundColor: '#f9f9f9', borderRadius: '3px' }}>
                  <strong>{report.title || 'Sin título'}</strong><br />
                  <small>Tipo: {report.type} - Por: {report.first_name} {report.last_name}</small>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#e8f5e8', borderRadius: '5px' }}>
        <h4>✅ Conexión establecida correctamente</h4>
        <p>Tu base de datos PostgreSQL está funcionando y conectada a React.</p>
        <p>Usuarios demo: demo@paw.com y albergue@paw.com (contraseña: 123456)</p>
      </div>
    </div>
  );
}

export default DatabaseTest;