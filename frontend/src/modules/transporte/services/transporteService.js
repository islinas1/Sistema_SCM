import api from '@/lib/api'

export const enviosPendientes = () => api.get('/transporte/envios').then((r) => r.data)
export const vehiculosDisponibles = () => api.get('/transporte/vehiculos').then((r) => r.data)
export const transportistasDisponibles = () => api.get('/transporte/transportistas').then((r) => r.data)
export const asignarTransporte = (idEnvio, datos) =>
  api.post(`/transporte/envios/${idEnvio}/asignar`, datos).then((r) => r.data)
export const rastrearEnvio = (codigo) =>
  api.get(`/transporte/rastreo/${codigo}`).then((r) => r.data)