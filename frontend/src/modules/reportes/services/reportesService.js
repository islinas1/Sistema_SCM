import api from '@/lib/api'

export const obtenerKpis = (filtros) =>
  api.get('/reportes/kpis', { params: filtros }).then((r) => r.data)
export const ventasPorPais = (filtros) =>
  api.get('/reportes/ventas-pais', { params: filtros }).then((r) => r.data)
export const evolucionMensual = (filtros) =>
  api.get('/reportes/evolucion', { params: filtros }).then((r) => r.data)
export const stockPorCategoria = () =>
  api.get('/reportes/stock-categoria').then((r) => r.data)