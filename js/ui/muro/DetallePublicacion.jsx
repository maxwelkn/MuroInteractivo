import { useEffect, useRef, useState } from 'react'
import { ComentariosDetalle } from './ComentariosDetalle.jsx'
import { fechaPublicacion } from './fechaPublicacion.js'
import '../../../css/detalle-publicacion.css'

export function DetallePublicacion({
  id, consultarPublicacion, volverAlMuro, enfocarTitulo,
  comentariosPublicacion, perfil, abrirSesion, bloqueado, alCambiarEnvio,
}) {
  const [publicacion, setPublicacion] = useState(null)
  const [estado, setEstado] = useState('cargando')
  const [reintento, setReintento] = useState(0)
  const titulo = useRef(null)

  useEffect(() => {
    if (enfocarTitulo) titulo.current?.focus()
  }, [enfocarTitulo])

  useEffect(() => {
    let vigente = true
    consultarPublicacion.ejecutar(id)
      .then((resultado) => {
        if (!vigente) return
        setPublicacion(resultado)
        setEstado(resultado ? 'disponible' : 'ausente')
      })
      .catch(() => {
        if (vigente) setEstado('error')
      })
    return () => { vigente = false }
  }, [id, consultarPublicacion, reintento])

  useEffect(() => {
    if (!publicacion) return
    const tituloAnterior = document.title
    document.title = `${publicacion.titulo} · El Pasillo`
    return () => { document.title = tituloAnterior }
  }, [publicacion])

  function volverAConsultar() {
    setEstado('cargando')
    setReintento((anterior) => anterior + 1)
    titulo.current?.focus()
  }

  return (
    <section className="detalle-publicacion" aria-labelledby="titulo-publicacion">
      <a className="detalle-publicacion__volver" href="./" onClick={volverAlMuro}>Volver al muro</a>
      <article>
        <h1 id="titulo-publicacion" ref={titulo} tabIndex={-1}>{publicacion?.titulo ?? 'Publicación'}</h1>
        {estado === 'cargando' && <p role="status">Cargando publicación…</p>}
        {estado === 'ausente' && <p role="status">Esta publicación no está disponible.</p>}
        {estado === 'error' && (
          <div>
            <p role="alert">No pudimos abrir la publicación. Vuelve a intentarlo.</p>
            <button type="button" onClick={volverAConsultar}>Reintentar</button>
          </div>
        )}
        {publicacion && (
          <>
            <div className="detalle-publicacion__datos">
              <strong>{publicacion.autorNombre}</strong>
              <time dateTime={publicacion.fechaIso}>{fechaPublicacion(publicacion.fechaIso)}</time>
              <span className="publicacion__tema">{publicacion.tema}</span>
              {publicacion.version > 0 && <span>Editada</span>}
            </div>
            <p className="detalle-publicacion__texto">{publicacion.contenido}</p>
          </>
        )}
      </article>
      {publicacion && comentariosPublicacion && (
        <ComentariosDetalle publicacionId={publicacion.id} comentariosPublicacion={comentariosPublicacion}
          perfil={perfil} abrirSesion={abrirSesion} bloqueado={bloqueado} alCambiarEnvio={alCambiarEnvio} />
      )}
    </section>
  )
}
