import { useEffect, useRef, useState } from 'react'
import {
  ErrorPublicacion, MAXIMO_CONTENIDO, MAXIMO_TITULO, TEMAS_MURO,
} from '../../domain/BorradorPublicacion.js'

export function EditorPublicacion({
  perfil, publicacion, temaInicial, publicarEnMuro, editarPublicacion, cerrar,
  alPublicar, alEditar, bloqueado, alCambiarEnvio,
}) {
  const tituloPanel = useRef(null)
  const intento = useRef(null)
  const [enviando, setEnviando] = useState(false)
  const [mensaje, setMensaje] = useState('')
  const [longitud, setLongitud] = useState(publicacion?.contenido.length ?? 0)
  const editando = Boolean(publicacion)
  const idEditor = editando ? 'editar-publicacion' : 'nueva-publicacion'
  const accion = editando ? 'Guardar cambios' : 'Publicar'
  const accionEnCurso = editando ? 'Guardando…' : 'Publicando…'
  const errorEnvio = editando ? 'No se pudieron guardar los cambios.' : 'No se pudo publicar el mensaje.'

  useEffect(() => {
    tituloPanel.current?.focus()
  }, [])

  async function publicar(evento) {
    evento.preventDefault()
    if (enviando || bloqueado) return

    const borrador = Object.fromEntries(new FormData(evento.currentTarget))
    setEnviando(true)
    alCambiarEnvio?.(true)
    setMensaje('')

    try {
      if (editando) {
        const editada = await editarPublicacion.ejecutar({ publicacion, borrador, perfil })
        alEditar(editada)
      } else {
        const huella = JSON.stringify(borrador)
        if (intento.current?.huella !== huella) {
          intento.current = { huella, id: crypto.randomUUID() }
        }
        const id = await publicarEnMuro.ejecutar({ id: intento.current.id, borrador, perfil })
        alPublicar(id, borrador.tema)
      }
    } catch (error) {
      setMensaje(error instanceof ErrorPublicacion
        ? error.message
        : `${errorEnvio} Inténtalo otra vez.`)
    } finally {
      setEnviando(false)
      alCambiarEnvio?.(false)
    }
  }

  return (
    <section className="registro" id={idEditor} aria-labelledby={`titulo-${idEditor}`}>
      <div className="registro__cabecera">
        <h2 id={`titulo-${idEditor}`} ref={tituloPanel} tabIndex={-1}>
          {editando ? 'Editar publicación' : 'Nueva publicación'}
        </h2>
        <button className="registro__enlace" type="button" onClick={cerrar} disabled={enviando || bloqueado}>
          Volver al muro
        </button>
      </div>
      <form className="registro__formulario editor" onSubmit={publicar}>
        <div className="registro__campo">
          <label htmlFor="publicacion-titulo">Título</label>
          <input id="publicacion-titulo" name="titulo" defaultValue={publicacion?.titulo}
            maxLength={MAXIMO_TITULO} required />
        </div>
        <div className="registro__campo">
          <label htmlFor="publicacion-tema">Tema</label>
          <select id="publicacion-tema" name="tema" defaultValue={publicacion?.tema ?? temaInicial ?? ''} required>
            <option value="" disabled>Elige un tema</option>
            {TEMAS_MURO.map((tema) => <option key={tema}>{tema}</option>)}
          </select>
        </div>
        <div className="registro__campo editor__mensaje">
          <label htmlFor="publicacion-contenido">Mensaje</label>
          <textarea id="publicacion-contenido" name="contenido" rows={5} defaultValue={publicacion?.contenido}
            maxLength={MAXIMO_CONTENIDO}
            aria-describedby="publicacion-limite" onChange={(evento) => setLongitud(evento.target.value.length)}
            required />
          <span id="publicacion-limite" className="editor__contador">{longitud} de {MAXIMO_CONTENIDO} caracteres</span>
        </div>
        {mensaje && <p className="registro__mensaje registro__mensaje--error" role="alert">{mensaje}</p>}
        <div className="registro__acciones">
          <button className="registro__enviar" type="submit" disabled={enviando || bloqueado}>
            {enviando ? accionEnCurso : accion}
          </button>
        </div>
      </form>
    </section>
  )
}
