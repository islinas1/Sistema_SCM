import { Modal, Button } from '@/components/ui'

export default function FormularioProveedor({ abierto, proveedor, onGuardar, onCerrar }) {
  return (
    <Modal
      abierto={abierto}
      titulo={proveedor ? 'Editar proveedor' : 'Formulario de proveedor'}
      onCerrar={onCerrar}
    >
      <p className="text-secondary text-sm">Pendiente — M-04</p>
      <div className="flex gap-3 mt-6">
        <Button className="flex-1" onClick={() => onGuardar?.({})}>Guardar</Button>
        <Button variant="secondary" className="flex-1" onClick={onCerrar}>Cancelar</Button>
      </div>
    </Modal>
  )
}