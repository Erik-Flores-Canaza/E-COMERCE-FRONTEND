import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LayoutApp from '../componets/layout';
import Login from '../pages/login/login';
import GestionarUsuario from '../pages/GestionarUsuario/gestionarUsuario';


export default function AppRouters() {
  return (
    <Router>
      <Routes>
        {/* Layout con rutas */}
        <Route path="/*" element={<LayoutApp />}>
          {/* Rutas hijas dentro del layout */}
          <Route path="login" element={<Login />} />
           <Route path="gestionarusuario" element={<GestionarUsuario />} />
          <Route path="*" element={<Login />} /> {/* Ruta por defecto */}
        </Route>
      </Routes>
    </Router>
  );
}
