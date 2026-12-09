import { useEffect, useRef, useState } from 'react'
import { fechaPublicacion } from './fechaPublicacion.js'
import { FormularioComentario } from './FormularioComentario.jsx'
import '../../../css/comentarios.css'

export function ComentariosDetalle({
  publicacionId, comentariosPublicacion, perfil, abrirSesion, bloqueado, alCambiarEnvio,
}) {
  const [comentarios, setComentarios] = useState([])
  const [cursor, setCursor] = useState(null)
  const [solicitud, setSolicitud] = useState({ cursor: null })
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(false)
  const [primeroNuevo, setPrimeroNuevo] = useState(null)
  const referenciaPrimero = useRef(null)
  const titulo = useRef(null)

  useEffect(() => {
    if (primeroNuevo) (referenciaPrimero.current ?? titulo.current)?.focus()
  }, [primeroNuevo])

  useEffect(() => {
    let vigente = true
    comentariosPublicacion.listar(publicacionId, solicitud.cursor)
      .then((pagina) => {
        if (!vigente) return
        setComentarios((anteriores) => solicitud.cursor ? [...anteriores, ...pagina.comentarios] : pagina.comentarios)
        setCursor(pagina.cursor)
        if (solicitud.cursor) setPrimeroNuevo(pagina.comentarios[0]?.id ?? 'fin')
      })
      .catch(() => {
        if (vigente) setError(true)
      })
      .finally(() => {
        if (vigente) setCargando(false)
      })
    return () => { vigente = false }
  }, [comentariosPublicacion, publicacionId, solicitud])

  function cargar(puntoDePartida = null) {
    setCargando(true)
    setError(false)
    setPrimeroNuevo(null)
    setSolicitud({ cursor: puntoDePartida })
  }

  function agregar(id, mensaje) {
    return comentariosPublicacion.agregar({ publicacionId, id, mensaje, perfil })
  }

  return (
    <section className="comentarios" aria-labelledby="titulo-comentarios">
      <h2 id="titulo-comentarios" ref={titulo} tabIndex={-1}>Comentarios</h2>
      {perfil ? (
        <FormularioComentario agregar={agregar} alComentar={cargar}
          bloqueado={bloqueado} alCambiarEnvio={alCambiarEnvio} />
      ) : (
        <button className="comentarios__sesion" type="button" onClick={abrirSesion}>Inicia sesión para comentar</button>
      )}
      {comentarios.length > 0 && (
        <ol className="comentarios__lista">
          {comentarios.map((comentario) => (
            <li key={comentario.id} tabIndex={-1}
              ref={comentario.id === primeroNuevo ? referenciaPrimero : undefined}>
              <div className="comentarios__datos">
                <strong>{comentario.autorNombre}</strong>
                <time dateTime={comentario.fechaIso}>{fechaPublicacion(comentario.fechaIso)}</time>
              </div>
              <p className="comentarios__mensaje">{comentario.mensaje}</p>
            </li>
          ))}
        </ol>
      )}
      {cargando && <p className="comentarios__estado" role="status">Cargando comentarios…</p>}
      {error && (
        <div className="comentarios__estado">
          <p role="alert">No pudimos cargar los comentarios.</p>
          <button type="button" onClick={() => cargar(solicitud.cursor)}>Reintentar comentarios</button>
        </div>
      )}
      {!cargando && !error && !comentarios.length && (
        <p className="comentarios__estado" role="status">Todavía no hay comentarios.</p>
      )}
      {!error && cursor && (
        <button type="button" disabled={cargando} onClick={() => cargar(cursor)}>Cargar más comentarios</button>
      )}
    </section>
  )
}
