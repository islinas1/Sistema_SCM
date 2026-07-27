import api from '@/lib/api'

export const listarProveedores = (filtros) =>
  api.get('/proveedores', { params: filtros }).then((r) => r.data)
export const obtenerProveedor = (id) =>
  api.get(`/proveedores/${id}`).then((r) => r.data)
export const crearProveedor = (datos) =>
  api.post('/proveedores', datos).then((r) => r.data)
export const actualizarProveedor = (id, datos) =>
  api.put(`/proveedores/${id}`, datos).then((r) => r.data)
export const darDeBajaProveedor = (id) =>
  api.delete(`/proveedores/${id}`).then((r) => r.data)
export const calificarProveedor = (id, calificacion) =>
  api.post(`/proveedores/${id}/calificaciones`, calificacion).then((r) => r.data)