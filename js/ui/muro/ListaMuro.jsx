import { useEffect, useRef, useState } from 'react'
import { ConfirmarEliminacion } from './ConfirmarEliminacion.jsx'
import { EntradaMuro } from './EntradaMuro.jsx'

export function ListaMuro({
  consultarMuro, temaActivo, autorUid, alAbrirPublicacion, alEditar, edicionBloqueada, publicacionEditada,
  eliminarDelMuro, eliminacionBloqueada, alEliminar, alCambiarEnvio,
}) {
  const [publicaciones, setPublicaciones] = useState([])
  const [cursor, setCursor] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(false)
  const [solicitud, setSolicitud] = useState({ cursor: null })
  const [aviso, setAviso] = useState('')
  const [primeraNueva, setPrimeraNueva] = useState(null)
  const [porEliminar, setPorEliminar] = useState(null)
  const [eliminada, setEliminada] = useState(null)
  const primerTituloNuevo = useRef(null)
  const cabecera = useRef(null)
  const origenEliminacion = useRef(null)
  const avisoEliminacion = useRef(null)

  useEffect(() => {
    if (eliminada) avisoEliminacion.current?.focus()
  }, [eliminada])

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

    consultarMuro.ejecutar(solicitud.cursor, temaActivo)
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
  }, [consultarMuro, solicitud, temaActivo])

  function cargar(puntoDePartida) {
    setCargando(true)
    setError(false)
    setAviso('')
    setSolicitud({ cursor: puntoDePartida })
  }

  function pedirConfirmacion(publicacion, boton) {
    origenEliminacion.current = boton
    setEliminada(null)
    setPorEliminar(publicacion)
  }

  function cancelarEliminacion() {
    setPorEliminar(null)
    origenEliminacion.current?.focus()
  }

  async function confirmarEliminacion() {
    await eliminarDelMuro(porEliminar)
    setPublicaciones((actuales) => actuales.filter(({ id }) => id !== porEliminar.id))
    setEliminada(porEliminar.id)
    setPorEliminar(null)
    alEliminar?.(porEliminar.id)
  }

  return (
    <section className="muro" id="muro-publicaciones" aria-labelledby="titulo-muro">
      <div className="muro__cabecera">
        <h2 id="titulo-muro" ref={cabecera} tabIndex={-1}>Publicaciones</h2>
        <span>Más recientes primero</span>
      </div>
      <p role="status" className="solo-lectores">{aviso}</p>
      {eliminada && (
        <p className="publicacion-eliminada" role="status" tabIndex={-1} ref={avisoEliminacion}>
          Publicación eliminada.
        </p>
      )}
      {publicaciones.length > 0 && (
        <ol className="muro__lista">
          {publicaciones.map((publicacion) => {
            const propia = publicacion.esDe(autorUid)
            return (
              <EntradaMuro
                key={publicacion.id}
                publicacion={publicacion}
                referenciaTitulo={publicacion.id === primeraNueva ? primerTituloNuevo : undefined}
                alAbrirPublicacion={alAbrirPublicacion}
                alEditar={propia ? alEditar : undefined}
                edicionBloqueada={edicionBloqueada}
                alEliminar={propia && eliminarDelMuro ? pedirConfirmacion : undefined}
                eliminacionBloqueada={eliminacionBloqueada}
              />
            )
          })}
        </ol>
      )}
      {cargando && <p className="muro__estado" role="status">Cargando publicaciones…</p>}
      {error && (
        <div className="muro__estado">
          <p role="alert">No pudimos cargar las publicaciones. Vuelve a intentarlo.</p>
          <button type="button" onClick={() => cargar(solicitud.cursor)}>Reintentar</button>
        </div>
      )}
      {!cargando && !error && !publicaciones.length && !cursor && (
        <p className="muro__estado" role="status">
          {temaActivo ? `Todavía no hay publicaciones en ${temaActivo}.` : 'Todavía no hay publicaciones en el muro.'}
        </p>
      )}
      {porEliminar?.esDe(autorUid) && (
        <ConfirmarEliminacion titulo={porEliminar.titulo} cancelar={cancelarEliminacion}
          confirmar={confirmarEliminacion} alCambiarEnvio={alCambiarEnvio} />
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
