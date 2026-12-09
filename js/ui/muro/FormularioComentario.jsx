import { useRef, useState } from 'react'
import { ErrorComentario, MAXIMO_COMENTARIO } from '../../domain/Comentario.js'

export function FormularioComentario({ agregar, alComentar, bloqueado, alCambiarEnvio }) {
  const [mensaje, setMensaje] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState('')
  const [confirmacion, setConfirmacion] = useState(false)
  const intento = useRef(null)

  function cambiarMensaje(evento) {
    setMensaje(evento.target.value)
    setConfirmacion(false)
  }

  async function enviar(evento) {
    evento.preventDefault()
    if (enviando || bloqueado) return
    setEnviando(true)
    alCambiarEnvio?.(true)
    setError('')
    setConfirmacion(false)

    try {
      if (intento.current?.mensaje !== mensaje) intento.current = { mensaje, id: crypto.randomUUID() }
      await agregar(intento.current.id, mensaje)
      intento.current = null
      setMensaje('')
      setConfirmacion(true)
      alComentar()
    } catch (fallo) {
      setError(fallo instanceof ErrorComentario
        ? fallo.message
        : 'No se pudo enviar el comentario. Inténtalo otra vez.')
    } finally {
      setEnviando(false)
      alCambiarEnvio?.(false)
    }
  }

  return (
    <form className="comentarios__formulario" onSubmit={enviar}>
      <label htmlFor="mensaje-comentario">Tu comentario</label>
      <textarea id="mensaje-comentario" value={mensaje} rows={3} maxLength={MAXIMO_COMENTARIO} required
        aria-describedby="limite-comentario" readOnly={enviando || bloqueado}
        onChange={cambiarMensaje} />
      <p id="limite-comentario" className="comentarios__limite">{mensaje.length} de {MAXIMO_COMENTARIO} caracteres</p>
      {error && <p className="comentarios__error" role="alert">{error}</p>}
      <button type="submit" disabled={enviando || bloqueado}>
        {enviando ? 'Enviando…' : 'Publicar comentario'}
      </button>
      {confirmacion && <p className="comentarios__confirmacion" role="status">Comentario publicado.</p>}
    </form>
  )
}
