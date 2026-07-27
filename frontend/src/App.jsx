import { Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import RutaProtegida from './router/rutasProtegidas'

import Login from './modules/seguridad/pages/Login'
import rutasSeguridad from './modules/seguridad/routes'
import rutasProveedores from './modules/proveedores/routes'
import rutasInventarios from './modules/inventarios/routes'
import rutasLogistica from './modules/logistica/routes'
import rutasTransporte from './modules/transporte/routes'
import rutasReportes from './modules/reportes/routes'

const rutasModulos = [
  ...rutasSeguridad,
  ...rutasProveedores,
  ...rutasInventarios,
  ...rutasLogistica,
  ...rutasTransporte,
  ...rutasReportes,
]

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={
          //<RutaProtegida>
            <MainLayout />
          //</RutaProtegida>
        }
      >
        <Route index element={<Navigate to="/reportes/dashboard" replace />} />
        {rutasModulos.map(({ path, element }) => (
          <Route key={path} path={path} element={element} />
        ))}
      </Route>
      <Route path="*" element={<div className="p-8">Página no encontrada</div>} />
    </Routes>
  )
}