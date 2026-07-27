import Envios from './pages/Envios'
import Rastreo from './pages/Rastreo'

export default [
  { path: 'transporte/envios', element: <Envios /> },
  { path: 'transporte/rastreo/:codigo', element: <Rastreo /> },
]