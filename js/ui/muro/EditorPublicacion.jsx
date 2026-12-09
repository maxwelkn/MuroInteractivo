import { useEffect, useRef, useState } from 'react'
import {
  ErrorPublicacion, MAXIMO_CONTENIDO, MAXIMO_TITULO, TEMAS_MURO,
} from '../../domain/BorradorPublicacion.js'

export function EditorPublicacion({ perfil, publicarEnMuro, cerrar, alPublicar, bloqueado, alCambiarEnvio }) {
  const tituloPanel = useRef(null)
  const intento = useRef(null)
  const [enviando, setEnviando] = useState(false)
  const [mensaje, setMensaje] = useState('')
  const [longitud, setLongitud] = useState(0)

  useEffect(() => {
    tituloPanel.current?.focus()
  }, [])

  async function publicar(evento) {
    evento.preventDefault()
    if (enviando || bloqueado) return

    const borrador = Object.fromEntries(new FormData(evento.currentTarget))
    const huella = JSON.stringify(borrador)
    setEnviando(true)
    alCambiarEnvio?.(true)
    setMensaje('')

    try {
      if (intento.current?.huella !== huella) {
        intento.current = { huella, id: crypto.randomUUID() }
      }
      const id = await publicarEnMuro.ejecutar({ id: intento.current.id, borrador, perfil })
      alPublicar(id)
    } catch (error) {
      setMensaje(error instanceof ErrorPublicacion
        ? error.message
        : 'No se pudo publicar el mensaje. Inténtalo otra vez.')
    } finally {
      setEnviando(false)
      alCambiarEnvio?.(false)
    }
  }

  return (
    <section className="registro" id="nueva-publicacion" aria-labelledby="titulo-nueva-publicacion">
      <div className="registro__cabecera">
        <h2 id="titulo-nueva-publicacion" ref={tituloPanel} tabIndex={-1}>Nueva publicación</h2>
        <button className="registro__enlace" type="button" onClick={cerrar} disabled={enviando || bloqueado}>
          Volver al muro
        </button>
      </div>
      <form className="registro__formulario editor" onSubmit={publicar}>
        <div className="registro__campo">
          <label htmlFor="publicacion-titulo">Título</label>
          <input id="publicacion-titulo" name="titulo" maxLength={MAXIMO_TITULO} required />
        </div>
        <div className="registro__campo">
          <label htmlFor="publicacion-tema">Tema</label>
          <select id="publicacion-tema" name="tema" defaultValue="" required>
            <option value="" disabled>Elige un tema</option>
            {TEMAS_MURO.map((tema) => <option key={tema}>{tema}</option>)}
          </select>
        </div>
        <div className="registro__campo editor__mensaje">
          <label htmlFor="publicacion-contenido">Mensaje</label>
          <textarea id="publicacion-contenido" name="contenido" rows={5} maxLength={MAXIMO_CONTENIDO}
            aria-describedby="publicacion-limite" onChange={(evento) => setLongitud(evento.target.value.length)}
            required />
          <span id="publicacion-limite" className="editor__contador">{longitud} de {MAXIMO_CONTENIDO} caracteres</span>
        </div>
        {mensaje && <p className="registro__mensaje registro__mensaje--error" role="alert">{mensaje}</p>}
        <div className="registro__acciones">
          <button className="registro__enviar" type="submit" disabled={enviando || bloqueado}>
            {enviando ? 'Publicando…' : 'Publicar'}
          </button>
        </div>
      </form>
    </section>
  )
}
