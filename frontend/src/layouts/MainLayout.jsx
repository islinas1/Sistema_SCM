import { Outlet, NavLink } from 'react-router-dom'
import {
  LayoutDashboard, Users, Package, Map as MapIcon,
  Truck, FileText, Settings, HelpCircle,
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

const menu = [
  { to: '/reportes/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/proveedores', icon: Users, label: 'Proveedores' },
  { to: '/inventarios/stock', icon: Package, label: 'Inventarios' },
  { to: '/logistica/rutas', icon: MapIcon, label: 'Logística' },
  { to: '/transporte/envios', icon: Truck, label: 'Transporte' },
  { to: '/reportes/exportar', icon: FileText, label: 'Reportes' },
  { to: '/seguridad/usuarios', icon: Settings, label: 'Configuración' },
]

export default function MainLayout() {
  const { usuario, logout } = useAuth()
  const inicial = usuario?.nombre?.charAt(0).toUpperCase() ?? '?'

  return (
    <div className="flex min-h-screen bg-surface">
      <aside className="w-14 bg-white border-r border-slate-200 flex flex-col items-center py-4 shrink-0">
        <nav className="flex-1 flex flex-col gap-1">
          {menu.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              title={label}
              className={({ isActive }) =>
                `w-10 h-10 flex items-center justify-center rounded-lg transition ${
                  isActive
                    ? 'bg-blue-50 text-primary'
                    : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600'
                }`
              }
            >
              <Icon size={20} />
            </NavLink>
          ))}
        </nav>

        <div className="flex flex-col gap-2 items-center">
          <button
            title="Ayuda"
            className="w-10 h-10 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
          >
            <HelpCircle size={20} />
          </button>
          <button
            onClick={logout}
            title={`${usuario?.nombre ?? ''} — cerrar sesión`}
            className="w-9 h-9 rounded-full bg-primary text-white text-sm font-medium"
          >
            {inicial}
          </button>
        </div>
      </aside>

      <main className="flex-1 p-6 min-w-0">
        <Outlet />
      </main>
    </div>
  )
}