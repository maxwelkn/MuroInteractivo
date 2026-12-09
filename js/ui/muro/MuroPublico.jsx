import { useEffect, useRef, useState } from 'react'
import { EntradaMuro } from './EntradaMuro.jsx'

export function MuroPublico({ consultarMuro, autorUid, alEditar, edicionBloqueada, publicacionEditada }) {
  const [publicaciones, setPublicaciones] = useState([])
  const [cursor, setCursor] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(false)
  const [solicitud, setSolicitud] = useState({ cursor: null })
  const [aviso, setAviso] = useState('')
  const [primeraNueva, setPrimeraNueva] = useState(null)
  const primerTituloNuevo = useRef(null)
  const cabecera = useRef(null)

  useEffect(() => {
    if (aviso) (primerTituloNuevo.current ?? cabecera.current)?.focus()
  }, [aviso, primeraNueva])

  useEffect(() => {
    if (!publicacionEditada) return
    setPublicaciones((actuales) => actuales.map((publicacion) => (
      publicacion.id === publicacionEditada.id ? publicacionEditada : publicacion
    )))
  }, [publicacionEditada])

  useEffect(() => {
    let vigente = true

    consultarMuro.ejecutar(solicitud.cursor)
      .then((pagina) => {
        if (!vigente) return
        setPublicaciones((anteriores) => solicitud.cursor
          ? [...anteriores, ...pagina.publicaciones]
          : pagina.publicaciones)
        setCursor(pagina.cursor)
        if (solicitud.cursor) {
          setPrimeraNueva(pagina.publicaciones[0]?.id ?? null)
          setAviso(pagina.publicaciones.length
            ? 'Se cargaron más publicaciones.'
            : 'Has llegado al final del muro.')
        }
      })
      .catch(() => {
        if (vigente) setError(true)
      })
      .finally(() => {
        if (vigente) setCargando(false)
      })

    return () => { vigente = false }
  }, [consultarMuro, solicitud])

  function cargar(puntoDePartida) {
    setCargando(true)
    setError(false)
    setAviso('')
    setSolicitud({ cursor: puntoDePartida })
  }

  return (
    <section className="muro" aria-labelledby="titulo-muro">
      <div className="muro__cabecera">
        <h2 id="titulo-muro" ref={cabecera} tabIndex={-1}>Publicaciones</h2>
        <span>Más recientes primero</span>
      </div>
      <p role="status" className="solo-lectores">{aviso}</p>
      {publicaciones.length > 0 && (
        <ol className="muro__lista">
          {publicaciones.map((publicacion) => (
            <EntradaMuro
              key={publicacion.id}
              publicacion={publicacion}
              referenciaTitulo={publicacion.id === primeraNueva ? primerTituloNuevo : undefined}
              alEditar={publicacion.esDe(autorUid) ? alEditar : undefined}
              edicionBloqueada={edicionBloqueada}
            />
          ))}
        </ol>
      )}
      {cargando && <p className="muro__estado" role="status">Cargando publicaciones…</p>}
      {error && (
        <div className="muro__estado">
          <p role="alert">No pudimos cargar las publicaciones. Vuelve a intentarlo.</p>
          <button type="button" onClick={() => cargar(solicitud.cursor)}>Reintentar</button>
        </div>
      )}
      {!cargando && !error && !publicaciones.length && (
        <p className="muro__estado">Todavía no hay publicaciones en el muro.</p>
      )}
      {!error && cursor && (
        <div className="muro__pie">
          <button type="button" disabled={cargando} onClick={() => cargar(cursor)}>
            Cargar más publicaciones
          </button>
        </div>
      )}
    </section>
  )
}
