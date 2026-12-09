import { useEffect, useState } from 'react'

export function usarSesion(sesionCuenta) {
  const [estado, setEstado] = useState({ perfil: null, cargando: Boolean(sesionCuenta), error: false })
  const [salida, setSalida] = useState(null)

  useEffect(() => {
    if (!sesionCuenta) return

    function avisar(perfil) {
      setEstado((anterior) => ({ perfil, cargando: false, error: !perfil && anterior.error }))
    }

    function informarError() {
      setEstado({ perfil: null, cargando: false, error: true })
    }

    try {
      return sesionCuenta.observar(avisar, informarError)
    } catch {
      informarError()
    }
  }, [sesionCuenta])

  async function cerrarSesion() {
    setSalida('cerrando')
    try {
      await sesionCuenta.cerrar()
      setSalida('confirmada')
      return true
    } catch {
      setSalida('error')
      return false
    }
  }

  return { ...estado, salida, cerrarSesion }
}
