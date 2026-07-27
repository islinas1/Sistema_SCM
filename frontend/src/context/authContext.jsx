import { createContext, useContext, useState, useEffect } from 'react'
import api from '@/lib/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null)
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('scm_token')
    if (!token) return setCargando(false)
    api.get('/seguridad/perfil')
      .then((res) => setUsuario(res.data))
      .catch(() => localStorage.removeItem('scm_token'))
      .finally(() => setCargando(false))
  }, [])

  const login = async (correo, password) => {
    const { data } = await api.post('/seguridad/login', { correo, password })
    localStorage.setItem('scm_token', data.token)
    setUsuario(data.usuario)
    return data.usuario
  }

  const logout = () => {
    localStorage.removeItem('scm_token')
    setUsuario(null)
  }

  const tienePermiso = (modulo) =>
    usuario?.permisos?.some((p) => p.modulo === modulo) ?? false

  return (
    <AuthContext.Provider value={{ usuario, cargando, login, logout, tienePermiso }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)