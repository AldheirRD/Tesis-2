import React from 'react';
import { useAuth } from '../context/AuthContext';

function Dashboard() {
  const { user, logout } = useAuth();

  const getRoleDisplay = (role) => {
    const roles = {
      'USER': 'Usuario Normal',
      'SHELTER': 'Albergue',
      'FOSTER': 'Hogar Temporal',
      'VET': 'Veterinaria',
      'ADMIN': 'Administrador'
    };
    return roles[role] || role;
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>🐾 PawConnection Dashboard</h1>
        <button 
          onClick={logout}
          style={{ 
            padding: '8px 16px', 
            backgroundColor: '#dc3545', 
            color: 'white', 
            border: 'none', 
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Cerrar Sesión
        </button>
      </div>

      <div style={{ backgroundColor: '#f8f9fa', padding: '20px', borderRadius: '10px', marginBottom: '30px' }}>
        <h3>¡Bienvenido, {user.first_name} {user.last_name}!</h3>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Rol:</strong> {getRoleDisplay(user.role)}</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
        
        {/* Módulo para todos los usuarios */}
        <div style={{ backgroundColor: '#e3f2fd', padding: '20px', borderRadius: '10px' }}>
          <h4>📋 Reportes</h4>
          <p>Ver y crear reportes de mascotas perdidas o abandonadas</p>
          <button style={{ padding: '8px 16px', backgroundColor: '#2196f3', color: 'white', border: 'none', borderRadius: '5px' }}>
            Ver Reportes
          </button>
        </div>

        {/* Solo para usuarios normales */}
        {user.role === 'USER' && (
          <div style={{ backgroundColor: '#e8f5e9', padding: '20px', borderRadius: '10px' }}>
            <h4>🐕 Mis Mascotas</h4>
            <p>Administra el perfil de tus mascotas</p>
            <button style={{ padding: '8px 16px', backgroundColor: '#4caf50', color: 'white', border: 'none', borderRadius: '5px' }}>
              Gestionar Mascotas
            </button>
          </div>
        )}

        {/* Para albergues y hogares temporales */}
        {(user.role === 'SHELTER' || user.role === 'FOSTER') && (
          <div style={{ backgroundColor: '#fff3e0', padding: '20px', borderRadius: '10px' }}>
            <h4>🏠 Acogidos</h4>
            <p>Gestiona los animales que tienes en acogida</p>
            <button style={{ padding: '8px 16px', backgroundColor: '#ff9800', color: 'white', border: 'none', borderRadius: '5px' }}>
              Ver Acogidos
            </button>
          </div>
        )}

        {/* Para veterinarias */}
        {user.role === 'VET' && (
          <div style={{ backgroundColor: '#f3e5f5', padding: '20px', borderRadius: '10px' }}>
            <h4>🏥 Servicios</h4>
            <p>Publica promociones y servicios veterinarios</p>
            <button style={{ padding: '8px 16px', backgroundColor: '#9c27b0', color: 'white', border: 'none', borderRadius: '5px' }}>
              Gestionar Servicios
            </button>
          </div>
        )}

        {/* Mapa para todos */}
        <div style={{ backgroundColor: '#e0f2f1', padding: '20px', borderRadius: '10px' }}>
          <h4>🗺️ Mapa</h4>
          <p>Visualiza reportes y organizaciones cercanas</p>
          <button style={{ padding: '8px 16px', backgroundColor: '#009688', color: 'white', border: 'none', borderRadius: '5px' }}>
            Ver Mapa
          </button>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;