import api from '@/lib/api'

export const listarUsuarios = () => api.get('/seguridad/usuarios').then((r) => r.data)
export const crearUsuario = (datos) => api.post('/seguridad/usuarios', datos).then((r) => r.data)