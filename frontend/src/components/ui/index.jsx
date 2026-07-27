import { Star, X, ChevronLeft, ChevronRight } from 'lucide-react'

export function Button({ variant = 'primary', className = '', ...props }) {
  const base = 'px-4 py-2 rounded-lg text-sm font-medium transition disabled:opacity-50'
  const variants = {
    primary: 'bg-primary text-white hover:bg-blue-700',
    secondary: 'border border-slate-300 text-slate-700 hover:bg-slate-50 bg-white',
    danger: 'bg-danger text-white hover:bg-red-600',
  }
  return <button className={`${base} ${variants[variant]} ${className}`} {...props} />
}

export function Card({ title, children, actions, className = '' }) {
  return (
    <div className={`bg-white rounded-xl border border-slate-200 p-5 ${className}`}>
      {(title || actions) && (
        <div className="flex items-center justify-between mb-4">
          {title && <h2 className="text-base font-medium">{title}</h2>}
          {actions && <div className="flex gap-2">{actions}</div>}
        </div>
      )}
      {children}
    </div>
  )
}

export function Input({ label, error, className = '', ...props }) {
  return (
    <div className="space-y-1">
      {label && <label className="text-sm text-slate-600">{label}</label>}
      <input
        className={`w-full px-3 py-2 border border-slate-300 rounded-lg text-sm
                    focus:outline-none focus:ring-2 focus:ring-blue-200 ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-danger">{error}</p>}
    </div>
  )
}

export function Select({ label, opciones = [], className = '', ...props }) {
  return (
    <div className="space-y-1">
      {label && <label className="text-sm text-slate-600">{label}</label>}
      <select
        className={`w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white
                    focus:outline-none focus:ring-2 focus:ring-blue-200 ${className}`}
        {...props}
      >
        {opciones.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  )
}

export function Table({ columnas, datos = [], seleccionable = false, seleccionados = [], onSeleccionar, onFila }) {
  const todos = datos.length > 0 && seleccionados.length === datos.length

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200">
      <table className="w-full text-sm">
        <thead className="bg-slate-50">
          <tr>
            {seleccionable && (
              <th className="w-10 px-3 py-3">
                <input
                  type="checkbox"
                  checked={todos}
                  onChange={(e) => onSeleccionar?.(e.target.checked ? datos.map((d) => d.id) : [])}
                />
              </th>
            )}
            {columnas.map((c) => (
              <th key={c.key} className="text-left px-4 py-3 font-medium text-slate-600">
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {datos.length === 0 ? (
            <tr>
              <td colSpan={columnas.length + (seleccionable ? 1 : 0)}
                  className="px-4 py-10 text-center text-secondary">
                Sin registros
              </td>
            </tr>
          ) : (
            datos.map((fila, i) => (
              <tr
                key={fila.id ?? i}
                onClick={() => onFila?.(fila)}
                className="border-t border-slate-100 hover:bg-slate-50"
              >
                {seleccionable && (
                  <td className="px-3 py-3" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={seleccionados.includes(fila.id)}
                      onChange={(e) =>
                        onSeleccionar?.(
                          e.target.checked
                            ? [...seleccionados, fila.id]
                            : seleccionados.filter((s) => s !== fila.id)
                        )
                      }
                    />
                  </td>
                )}
                {columnas.map((c) => (
                  <td key={c.key} className="px-4 py-3">
                    {c.render ? c.render(fila) : fila[c.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export function Badge({ texto, estado = 'neutro' }) {
  const colores = {
    ok: 'bg-emerald-50 text-emerald-700',
    alerta: 'bg-amber-50 text-amber-700',
    error: 'bg-red-50 text-red-700',
    info: 'bg-blue-50 text-blue-700',
    neutro: 'bg-slate-100 text-slate-600',
  }
  return (
    <span className={`px-2 py-1 rounded text-xs ${colores[estado] ?? colores.neutro}`}>
      {texto ?? estado}
    </span>
  )
}

export function Modal({ abierto, titulo, onCerrar, children, ancho = 'max-w-lg' }) {
  if (!abierto) return null
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className={`bg-white rounded-xl p-6 w-full ${ancho} max-h-[90vh] overflow-y-auto`}>
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-base font-medium">{titulo}</h3>
          <button onClick={onCerrar} className="text-slate-400 hover:text-slate-600">
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export function Rating({ valor = 0, max = 5 }) {
  return (
    <span className="flex gap-0.5">
      {Array.from({ length: max }, (_, i) => (
        <Star
          key={i}
          size={14}
          className={i < Math.round(valor) ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}
        />
      ))}
    </span>
  )
}

export function Semaforo({ actual = 0, minimo = 0 }) {
  const estado = actual === 0 ? 'rojo' : actual <= minimo ? 'amarillo' : 'verde'
  const luces = ['verde', 'amarillo', 'rojo']
  const colores = { verde: 'bg-emerald-500', amarillo: 'bg-amber-400', rojo: 'bg-red-500' }
  return (
    <span className="inline-flex flex-col gap-0.5 p-1 bg-slate-800 rounded w-fit">
      {luces.map((l) => (
        <span key={l} className={`w-2 h-2 rounded-full ${estado === l ? colores[l] : 'bg-slate-600'}`} />
      ))}
    </span>
  )
}

export function Paginacion({ pagina = 1, totalPaginas = 1, onCambiar }) {
  return (
    <div className="flex justify-end items-center gap-1 pt-4">
      <button
        disabled={pagina <= 1}
        onClick={() => onCambiar?.(pagina - 1)}
        className="w-8 h-8 flex items-center justify-center rounded border border-slate-200 text-slate-500 disabled:opacity-40"
      >
        <ChevronLeft size={16} />
      </button>
      <span className="w-8 h-8 flex items-center justify-center rounded border border-primary text-primary text-sm">
        {pagina}
      </span>
      <button
        disabled={pagina >= totalPaginas}
        onClick={() => onCambiar?.(pagina + 1)}
        className="w-8 h-8 flex items-center justify-center rounded border border-slate-200 text-slate-500 disabled:opacity-40"
      >
        <ChevronRight size={16} />
      </button>
    </div>
  )
}