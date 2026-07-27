import api from '@/lib/api'

export const listarRutas = () => api.get('/logistica/rutas').then((r) => r.data)
export const crearRuta = (datos) => api.post('/logistica/rutas', datos).then((r) => r.data)
export const enviosActivos = () => api.get('/logistica/envios-activos').then((r) => r.data)