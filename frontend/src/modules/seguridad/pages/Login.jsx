import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { Input, Button } from '@/components/ui'

export default function Login() {
  const [correo, setCorreo] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const enviar = async () => {
    setError('')
    setCargando(true)
    try {
      await login(correo, password)
      navigate('/reportes/dashboard')
    } catch {
      setError('Credenciales incorrectas')
    } finally {
      setCargando(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface p-4">
      <div className="bg-white rounded-xl border border-slate-200 p-8 w-full max-w-sm space-y-5">
        <h1 className="text-2xl font-semibold text-center">Sistema SCM</h1>
        <Input label="Email" type="email" value={correo} onChange={(e) => setCorreo(e.target.value)} />
        <Input label="Contraseña" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <p className="text-xs text-danger">{error}</p>}
        <Button className="w-full" disabled={cargando} onClick={enviar}>
          {cargando ? 'Ingresando…' : 'Iniciar sesión'}
        </Button>
      </div>
    </div>
  )
}