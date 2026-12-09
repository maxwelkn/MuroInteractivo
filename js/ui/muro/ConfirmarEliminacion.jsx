import { useEffect, useRef, useState } from 'react'
import { ErrorPublicacion } from '../../domain/BorradorPublicacion.js'

export function ConfirmarEliminacion({ titulo, cancelar, confirmar, alCambiarEnvio }) {
  const dialogo = useRef(null)
  const botonCancelar = useRef(null)
  const [eliminando, setEliminando] = useState(false)
  const [mensaje, setMensaje] = useState('')

  useEffect(() => {
    const modal = dialogo.current
    modal.showModal()
    botonCancelar.current?.focus()
    return () => { modal.close() }
  }, [])

  function descartar() {
    if (eliminando) return
    dialogo.current?.close()
    cancelar()
  }

  function cancelarConTeclado(evento) {
    evento.preventDefault()
    descartar()
  }

  async function eliminar() {
    if (eliminando) return
    setEliminando(true)
    alCambiarEnvio?.(true)
    setMensaje('')

    try {
      await confirmar()
    } catch (error) {
      setMensaje(error instanceof ErrorPublicacion
        ? error.message
        : 'No se pudo eliminar la publicación. Inténtalo otra vez.')
    } finally {
      setEliminando(false)
      alCambiarEnvio?.(false)
    }
  }

  return (
    <dialog className="eliminar" aria-labelledby="eliminar-titulo" aria-describedby="eliminar-aviso"
      ref={dialogo} onCancel={cancelarConTeclado}>
      <h2 id="eliminar-titulo">Eliminar publicación</h2>
      <p id="eliminar-aviso">
        Se quitará <strong>{titulo}</strong> del muro de forma permanente.
      </p>
      {mensaje && <p className="eliminar__error" role="alert">{mensaje}</p>}
      <div className="eliminar__acciones">
        <button type="button" ref={botonCancelar} disabled={eliminando} onClick={descartar}>
          Cancelar
        </button>
        <button className="eliminar__confirmar" type="button" disabled={eliminando} onClick={eliminar}>
          {eliminando ? 'Eliminando…' : 'Eliminar publicación'}
        </button>
      </div>
    </dialog>
  )
}
