# Frontend — Sistema SCM

Aplicación web del Sistema Global de Gestión de la Cadena de Suministro.
React 19 + Vite + Tailwind CSS v4.

**Desarrolladores asignados:** 3 integrantes
**Módulos:** Seguridad · Proveedores · Inventarios · Logística · Transporte · Reportes Globales

---

## Requisitos previos

| Herramienta | Versión mínima | Verificar con |
|---|---|---|
| Node.js | 20 LTS | `node -v` |
| npm | 10 | `npm -v` |
| Git | 2.40 | `git --version` |

**Extensiones recomendadas de VS Code:**

- ESLint
- Prettier — Code formatter
- Tailwind CSS IntelliSense
- ES7+ React/Redux snippets

---

## Instalación

```bash
git clone <url-del-repositorio>
cd scm-proyecto/frontend
npm install
```

Crear el archivo `frontend/.env.local` (no se sube al repositorio):

```env
VITE_API_URL=/api
```

Levantar el servidor de desarrollo:

```bash
npm run dev
```

La aplicación queda en `http://localhost:5173`.

### Sobre el backend

El frontend usa un proxy configurado en `vite.config.js` que redirige todas las peticiones de `/api` hacia `http://localhost:3000`. Si el backend no está corriendo, las pantallas cargan pero sin datos: eso es normal durante los primeros días.

**No esperen al backend para empezar.** Trabajen con datos falsos (ver sección Recomendaciones).

### Comandos disponibles

```bash
npm run dev        # servidor de desarrollo con recarga automática
npm run build      # compilar para producción
npm run preview    # previsualizar el build de producción
npm run lint       # revisar errores de código
```

---

## Dependencias instaladas

| Paquete | Para qué |
|---|---|
| `react-router-dom` | Navegación entre pantallas |
| `axios` | Peticiones HTTP al backend |
| `lucide-react` | Íconos según la guía de estilo |
| `react-i18next` + `i18next` | Multiidioma ES/EN/PT (HU-19) |
| `leaflet` + `react-leaflet` | Mapas (M-07, M-09, M-10) |
| `recharts` | Gráficos del dashboard (M-02) |
| `tailwindcss` | Estilos |

**No instalen paquetes adicionales sin avisar al equipo.** Cada dependencia nueva es una que los otros dos también van a tener que instalar, y una fuente más de conflictos en `package-lock.json`. Si necesitan una, se propone en el Daily Scrum.

---

## Estructura de carpetas

```
frontend/src/
│
├── modules/              ← CADA UNO TRABAJA SOLO EN SU CARPETA
│   └── <modulo>/
│       ├── pages/        Pantallas completas (una por ruta)
│       ├── components/   Componentes usados solo por este módulo
│       ├── services/     Llamadas HTTP al backend de este módulo
│       └── routes.jsx    Rutas del módulo (array exportado)
│
├── components/ui/        Componentes compartidos por TODOS los módulos
│   ├── index.jsx         Button, Card, Input, Select, Table, Badge,
│   │                     Modal, Rating, Semaforo, Paginacion
│   └── Mapa.jsx          Componente de mapa con Leaflet
│
├── layouts/              Estructura general (sidebar de íconos)
├── context/              Estado global (AuthContext)
├── lib/                  Cliente HTTP configurado (api.js)
├── i18n/                 Traducciones es.json / en.json / pt.json
├── router/               Protección de rutas por autenticación
├── App.jsx               Registro central de rutas
├── main.jsx              Punto de entrada
└── index.css             Variables de color y estilos base
```

---

## Qué se guarda en cada carpeta

### `modules/<tu-modulo>/pages/`

Una pantalla completa por archivo. El nombre coincide con lo que ve el usuario: `ListaProveedores.jsx`, `Dashboard.jsx`, `Rastreo.jsx`. Cada página maneja su propio estado de carga y de error.

```jsx
export default function ListaProveedores() {
  const [datos, setDatos] = useState([])
  const [cargando, setCargando] = useState(true)
  // ...
}
```

### `modules/<tu-modulo>/components/`

Piezas que solo usa tu módulo: un panel lateral, un formulario, una tarjeta específica. Si un componente lo van a necesitar dos módulos distintos, **no va aquí** — se propone al integrador para moverlo a `components/ui/`.

### `modules/<tu-modulo>/services/`

Todas las llamadas HTTP del módulo en un solo archivo. **Nunca llamar a `axios` directamente desde una página**: siempre importar la función del servicio. Así, cuando el backend cambie un endpoint, se corrige en un solo lugar.

```js
import api from '@/lib/api'

export const listarProveedores = (filtros) =>
  api.get('/proveedores', { params: filtros }).then((r) => r.data)
```

### `modules/<tu-modulo>/routes.jsx`

Exporta un array de objetos `{ path, element }`. `App.jsx` los importa automáticamente, así que **nadie necesita editar `App.jsx` para agregar una pantalla**.

```jsx
import Stock from './pages/Stock'
import Movimientos from './pages/Movimientos'

export default [
  { path: 'inventarios/stock', element: <Stock /> },
  { path: 'inventarios/movimientos', element: <Movimientos /> },
]
```

### `components/ui/`

Componentes reutilizables. **Solo el integrador los modifica.** Si necesitás un cambio (por ejemplo, que `Table` acepte una columna de acciones), lo pedís en el Daily Scrum en vez de editarlo vos. Si tres personas editan este archivo el mismo día, el conflicto de merge es seguro.

### `i18n/`

Los tres archivos de idioma deben tener **exactamente las mismas llaves**. Cuando agregás un texto nuevo, lo agregás en los tres. Nunca escribas texto directo en el JSX:

```jsx
// mal
<button>Guardar</button>

// bien
const { t } = useTranslation()
<button>{t('comun.guardar')}</button>
```

---

## Asignación de trabajo

| Desarrollador | Mockups | Pantallas | Carpetas |
|---|---|---|---|
| **Dev 1** | M-01, M-02, M-03 | Login · Dashboard · Lista de Proveedores | `seguridad/`, `reportes/`, `proveedores/pages/` |
| **Dev 2** | M-04, M-05, M-06 | Formulario Proveedor · Consulta de Stock · Movimiento de Inventario | `proveedores/components/`, `inventarios/` |
| **Dev 3** | M-07, M-08, M-09, M-10 | Planificación de Ruta · Asignación de Transporte · Rastreo · Mapa Global | `logistica/`, `transporte/` |

### Caso especial: módulo Proveedores

Es el único módulo compartido entre dos desarrolladores. Dev 1 hace la lista (M-03) y Dev 2 hace el formulario modal (M-04) que se abre desde esa lista.

Para que puedan trabajar en paralelo sin bloquearse, el formulario tiene un **contrato de props fijo** que no se modifica sin acuerdo entre ambos:

```jsx
<FormularioProveedor
  abierto={boolean}
  proveedor={objeto | null}      // null = crear · objeto = editar
  onGuardar={(datos) => {}}
  onCerrar={() => {}}
/>
```

Dev 1 solo lo importa y le pasa esas cuatro props. Dev 2 construye todo lo de adentro. Ninguno edita el archivo del otro.

---

## Archivos que NO se tocan

Responsabilidad exclusiva del integrador. Si necesitás un cambio, lo pedís en el Daily Scrum:

```
src/App.jsx
src/main.jsx
src/index.css
src/layouts/MainLayout.jsx
src/context/AuthContext.jsx
src/lib/api.js
src/router/rutasProtegidas.jsx
src/components/ui/
vite.config.js
package.json
```

---

## Guía de estilo visual

Definida en el punto 7.3 del informe y ya configurada en `index.css`. Usar siempre las clases de Tailwind, nunca colores escritos a mano.

| Elemento | Valor | Clase |
|---|---|---|
| Primario | `#2563EB` | `bg-primary` `text-primary` |
| Secundario | `#64748B` | `text-secondary` |
| Éxito | `#10B981` | `text-success` |
| Alerta | `#F59E0B` | `text-warning` |
| Error | `#EF4444` | `text-danger` |
| Fondo | `#F8FAFC` | `bg-surface` |
| Tipografía | Inter | `font-sans` |
| Radio de tarjetas | 12 px | `rounded-xl` |
| Radio de controles | 8 px | `rounded-lg` |
| Espaciado base | múltiplos de 4 | `gap-4` `p-6` |

---

## Endpoints que consume el frontend

Estos son los que ya están escritos en los archivos `services/`. Si el backend cambia alguno, avisa antes: rompe el trabajo de los tres a la vez.

| Método | Endpoint | Usado en |
|---|---|---|
| POST | `/api/seguridad/login` | M-01 |
| GET | `/api/seguridad/perfil` | AuthContext |
| GET | `/api/seguridad/usuarios` | Configuración |
| GET | `/api/proveedores` | M-03 |
| POST | `/api/proveedores` | M-04 |
| PUT | `/api/proveedores/:id` | M-04 |
| DELETE | `/api/proveedores/:id` | M-03 |
| POST | `/api/proveedores/:id/calificaciones` | M-03 |
| GET | `/api/inventarios/stock` | M-05 |
| GET | `/api/inventarios/almacenes` | M-05, M-06 |
| POST | `/api/inventarios/movimientos` | M-06 |
| POST | `/api/inventarios/transferencias` | Sprint 2 |
| GET | `/api/inventarios/ordenes` | Sprint 2 |
| GET | `/api/logistica/rutas` | M-07 |
| POST | `/api/logistica/rutas` | M-07 |
| GET | `/api/logistica/envios-activos` | M-10 |
| GET | `/api/transporte/envios` | M-08 |
| GET | `/api/transporte/vehiculos` | M-08 |
| GET | `/api/transporte/transportistas` | M-08 |
| POST | `/api/transporte/envios/:id/asignar` | M-08 |
| GET | `/api/transporte/rastreo/:codigo` | M-09 |
| GET | `/api/reportes/kpis` | M-02 |
| GET | `/api/reportes/ventas-pais` | M-02 |
| GET | `/api/reportes/evolucion` | M-02 |
| GET | `/api/reportes/stock-categoria` | M-02 |

El token JWT se adjunta automáticamente en `lib/api.js`. No hace falta agregarlo manualmente en cada llamada.

---

## Flujo de trabajo con Git

### Ramas

```
main        Versión estable presentable. Nadie pushea directo.
develop     Rama de integración. Recibe Pull Requests aprobados.
feature/*   Rama de trabajo individual.
```

```bash
feature/M01-M03-seguridad-dashboard-proveedores    # Dev 1
feature/M04-M06-formulario-inventarios             # Dev 2
feature/M07-M10-logistica-transporte               # Dev 3
```

### Ciclo diario

```bash
# 1. Al empezar el día
git checkout develop
git pull origin develop
git checkout tu-rama
git rebase develop

# 2. Trabajar y commitear seguido
git add .
git commit -m "feat(inventarios): agregar tabla de consulta de stock"

# 3. Al final del día
git push origin tu-rama

# 4. Al terminar una pantalla: Pull Request hacia develop
#    Requiere aprobación de otro integrante antes del merge
```

### Convención de commits

```
feat(modulo): descripción      Funcionalidad nueva
fix(modulo): descripción       Corrección de error
style(modulo): descripción     Cambios visuales sin lógica
refactor(modulo): descripción  Reorganización de código
docs: descripción              Documentación
chore: descripción             Configuración, dependencias
```

Ejemplos:

```
feat(proveedores): implementar tabla con calificación por estrellas
fix(inventarios): corregir validación de stock negativo en salidas
feat(transporte): agregar mapa de rastreo con Leaflet
```

La revisión cruzada por Pull Request no es burocracia: la Definition of Done del punto 6 del informe la exige, y el historial de PRs es la evidencia de que se cumplió.

---

## Recomendaciones

**Antes de escribir código, leé los criterios de aceptación.** Abrí el mockup que te tocó y el punto 4 del informe. Esos criterios son los que va a verificar el Tester. Si tu pantalla no los cumple, la Historia de Usuario no está terminada aunque el código funcione.

**Trabajá con datos falsos al principio.** El backend no va a estar listo el primer día. Definí un array de ejemplo dentro de tu página y armá toda la interfaz con eso:

```jsx
const DATOS_PRUEBA = [
  { id: 1, nit: '000001', nombre_comercial: 'Nombre Comercial', pais: 'Bolivia', calificacion: 4 },
  { id: 2, nit: '000002', nombre_comercial: 'Santa Pedro', pais: 'Brasil', calificacion: 5 },
]

const [datos, setDatos] = useState(DATOS_PRUEBA)   // luego: useState([])
```

Cuando el endpoint esté disponible, reemplazás el array por la llamada al servicio.

**No dupliques componentes.** Antes de hacer una tabla, revisá `components/ui/`. Si el componente existe pero le falta algo, se pide el cambio. Tres tablas distintas en tres módulos es exactamente lo que la modularización del punto 8 buscaba evitar.

**Nombres en español, consistentes con el informe.** Variables, funciones y archivos usan la misma terminología del documento: `proveedor`, `almacen`, `envio`, `movimiento`. Esto ayuda a que el profesor relacione el código con la documentación durante la defensa.

**Probá en pantalla chica.** El criterio de aceptación de HU-10 dice que el dashboard debe verse bien en tablet. Con F12 → modo dispositivo lo verificás en diez segundos.

**Commiteá seguido, pusheá al final del día.** Un commit por cada cosa que funciona. Si algo se rompe, poder volver atrás una hora vale mucho más que poder volver atrás tres días.

**Si algo te bloquea más de treinta minutos, avisá.** En un proyecto de ocho días, medio día perdido es el 6% del tiempo total. El Daily Scrum existe para eso.

**Antes de cada Sprint Review, cloná el proyecto en una carpeta limpia y corrélo.** Si no arranca, es porque falta documentar un paso o alguien no subió un archivo. Mejor descubrirlo antes de la demostración.

---

## Solución de problemas

**`npm install` falla o tarda muchísimo**

```bash
rm -rf node_modules package-lock.json
npm install
```

**La app arranca pero no carga datos**
Verificá que el backend esté corriendo en el puerto 3000. Probá `http://localhost:3000/api/health` en el navegador.

**Error de CORS**
No debería aparecer: el proxy de Vite lo evita. Si aparece, es porque alguien está llamando a `http://localhost:3000` directamente en vez de usar `/api`. Revisá que estés importando el cliente de `lib/api.js`.

**Los mapas se ven grises o los marcadores no aparecen**
Falta el CSS de Leaflet. Ya está importado en `main.jsx`; verificá que no lo hayas borrado.

**"Cannot find module '@/components/ui'"**
El alias `@` está definido en `vite.config.js`. Si el editor lo marca en rojo pero la app funciona, es solo el linter: reiniciá VS Code.

**Conflicto de merge en `package-lock.json`**

```bash
git checkout --theirs package-lock.json
npm install
git add package-lock.json
```

**La pantalla queda en blanco sin error visible**
Abrí la consola del navegador (F12 → Console). Casi siempre es un `import` mal escrito o un componente que devuelve `undefined`.