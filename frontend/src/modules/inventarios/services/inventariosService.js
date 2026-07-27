import api from '@/lib/api'

export const consultarStock = (filtros) =>
  api.get('/inventarios/stock', { params: filtros }).then((r) => r.data)
export const listarAlmacenes = () =>
  api.get('/inventarios/almacenes').then((r) => r.data)
export const registrarMovimiento = (datos) =>
  api.post('/inventarios/movimientos', datos).then((r) => r.data)
export const transferirStock = (datos) =>
  api.post('/inventarios/transferencias', datos).then((r) => r.data)
export const listarOrdenes = () =>
  api.get('/inventarios/ordenes').then((r) => r.data)