import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet'
import L from 'leaflet'
import icon from 'leaflet/dist/images/marker-icon.png'
import icon2x from 'leaflet/dist/images/marker-icon-2x.png'
import shadow from 'leaflet/dist/images/marker-shadow.png'

L.Icon.Default.mergeOptions({
  iconRetinaUrl: icon2x,
  iconUrl: icon,
  shadowUrl: shadow,
})

export default function Mapa({
  centro = [-16.5, -68.15],
  zoom = 12,
  marcadores = [],
  ruta = null,
  alto = 400,
}) {
  return (
    <MapContainer
      center={centro}
      zoom={zoom}
      style={{ height: alto, width: '100%', borderRadius: 8, zIndex: 0 }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap"
      />
      {marcadores.map((m, i) => (
        <Marker key={m.id ?? i} position={[m.lat, m.lng]}>
          {m.popup && <Popup>{m.popup}</Popup>}
        </Marker>
      ))}
      {ruta && <Polyline positions={ruta} color="#2563EB" weight={4} />}
    </MapContainer>
  )
}