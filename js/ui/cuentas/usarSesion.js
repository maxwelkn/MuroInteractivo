import { useEffect, useState } from 'react'

export function usarSesion(sesionCuenta) {
  const [estado, setEstado] = useState({ perfil: null, cargando: Boolean(sesionCuenta), error: false })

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

  return estado
}
