import { Navigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'

export default function RutaProtegida({ children }) {
  const { usuario, cargando } = useAuth()
  if (cargando) return <div className="p-8 text-secondary">Cargando…</div>
  if (!usuario) return <Navigate to="/login" replace />
  return children
}