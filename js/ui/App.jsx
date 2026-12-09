import { useEffect, useRef, useState } from 'react'
import { FormularioRegistro } from './cuentas/FormularioRegistro.jsx'
import { FormularioSesion } from './cuentas/FormularioSesion.jsx'
import { usarSesion } from './cuentas/usarSesion.js'
import { DetallePublicacion } from './muro/DetallePublicacion.jsx'
import { EditorPublicacion } from './muro/EditorPublicacion.jsx'
import { MuroPublico } from './muro/MuroPublico.jsx'
import { usarRutaPublicacion } from './muro/usarRutaPublicacion.js'

export function App({
  consultarMuro, consultarPublicacion, registrarCuenta, sesionCuenta,
  publicarEnMuro, editarPublicacion, eliminarPublicacion, comentariosPublicacion,
}) {
  const [panel, setPanel] = useState(null)
  const [vistaMuro, setVistaMuro] = useState({ temaActivo: null, revision: 0 })
  const { temaActivo, revision: revisionMuro } = vistaMuro
  const [ultimaPublicacion, setUltimaPublicacion] = useState({ id: null, confirmar: false })
  const [publicacionEnEdicion, setPublicacionEnEdicion] = useState(null)
  const [publicacionEditada, setPublicacionEditada] = useState(null)
  const [avisoEdicion, setAvisoEdicion] = useState(false)
  const [guardandoCambios, setGuardandoCambios] = useState(false)
  const { perfil, cargando, error, salida, cerrarSesion } = usarSesion(sesionCuenta)
  const { id: detalleId, muroVisitado, seguirEnlace } = usarRutaPublicacion()
  const mostrarDetalle = Boolean(consultarPublicacion) && detalleId !== null
  const cerrandoSesion = salida === 'cerrando'
  const botonRegistro = useRef(null)
  const botonSesion = useRef(null)
  const botonPublicar = useRef(null)
  const botonEditar = useRef(null)
  const resumenSesion = useRef(null)
  const confirmacionPublicacion = useRef(null)
  const enlaceDeOrigen = useRef(null)

  useEffect(() => {
    if (perfil && panel === 'sesion') {
      resumenSesion.current?.focus()
      setPanel(null)
    }
  }, [perfil, panel])

  useEffect(() => {
    if (ultimaPublicacion.confirmar || avisoEdicion) confirmacionPublicacion.current?.focus()
  }, [ultimaPublicacion, avisoEdicion])

  useEffect(() => {
    if (!perfil && salida === 'confirmada') botonSesion.current?.focus()
  }, [perfil, salida])

  useEffect(() => {
    if (!mostrarDetalle && enlaceDeOrigen.current?.isConnected) enlaceDeOrigen.current.focus()
  }, [mostrarDetalle])

  function cerrarPanel() {
    setPanel(null)
    setPublicacionEnEdicion(null)
    const boton = {
      registro: botonRegistro, sesion: botonSesion, publicacion: botonPublicar, edicion: botonEditar,
    }[panel]
    boton?.current?.focus()
  }

  function abrirEditor() {
    setUltimaPublicacion((anterior) => ({ ...anterior, confirmar: false }))
    setAvisoEdicion(false)
    setPublicacionEnEdicion(null)
    setPanel('publicacion')
  }

  function abrirEdicion(publicacion, boton) {
    botonEditar.current = boton
    setUltimaPublicacion((anterior) => ({ ...anterior, confirmar: false }))
    setAvisoEdicion(false)
    setPublicacionEnEdicion(publicacion)
    setPanel('edicion')
  }

  function seleccionarTema(tema) {
    setVistaMuro((vista) => ({ ...vista, temaActivo: tema }))
  }

  function abrirDetalle(evento) {
    const enlace = evento.currentTarget
    if (seguirEnlace(evento)) enlaceDeOrigen.current = enlace
  }

  function confirmarPublicacion(id, tema) {
    setPanel(null)
    setUltimaPublicacion({ id, confirmar: true })
    setVistaMuro((vista) => ({
      temaActivo: vista.temaActivo ? tema ?? vista.temaActivo : null,
      revision: vista.revision + 1,
    }))
  }

  function confirmarEdicion(publicacion) {
    const cambioDeTema = publicacionEnEdicion?.tema !== publicacion.tema
    setVistaMuro((vista) => {
      if (!vista.temaActivo || (!cambioDeTema && vista.temaActivo === publicacion.tema)) return vista
      return { temaActivo: publicacion.tema, revision: vista.revision + 1 }
    })
    setPanel(null)
    setPublicacionEnEdicion(null)
    setPublicacionEditada(publicacion)
    setAvisoEdicion(true)
  }

  function quitarAvisosDePublicacion(id) {
    if (ultimaPublicacion.id === id) {
      setUltimaPublicacion((anterior) => ({ ...anterior, confirmar: false }))
    }
    if (publicacionEditada?.id === id) {
      setAvisoEdicion(false)
      setPublicacionEditada(null)
    }
  }

  async function salir() {
    if (await cerrarSesion()) {
      setPanel(null)
      setPublicacionEnEdicion(null)
      setAvisoEdicion(false)
      setUltimaPublicacion((anterior) => ({ ...anterior, confirmar: false }))
    }
  }

  return (
    <>
      <a className="salto" href="#contenido">{mostrarDetalle ? 'Ir a la publicación' : 'Ir a las publicaciones'}</a>
      <header className="barra">
        <div className="marco barra__interior">
          <a className="barra__marca" href="./">
            <span className="marca-grafica" aria-hidden="true" />
            El Pasillo
          </a>
          {perfil && (
            <div className="barra__acciones">
              <span className="barra__sesion" tabIndex={-1} ref={resumenSesion}>Sesión de {perfil.nombre}</span>
              {publicarEnMuro && !mostrarDetalle && (
                <button className="barra__cuenta" type="button" aria-expanded={panel === 'publicacion'}
                  aria-controls={panel === 'publicacion' ? 'nueva-publicacion' : undefined}
                  onClick={abrirEditor} ref={botonPublicar} disabled={cerrandoSesion || guardandoCambios}>
                  Nueva publicación
                </button>
              )}
              <button className="barra__cuenta" type="button" disabled={cerrandoSesion || guardandoCambios} onClick={salir}>
                {cerrandoSesion ? 'Cerrando sesión…' : 'Cerrar sesión'}
              </button>
            </div>
          )}
          {cargando && <span role="status">Verificando sesión…</span>}
          {!cargando && !perfil && (
            <div className="barra__acciones">
              {registrarCuenta && (
                <button className="barra__cuenta" type="button" aria-expanded={panel === 'registro'}
                  aria-controls={panel === 'registro' ? 'registro' : undefined}
                  onClick={() => setPanel('registro')} ref={botonRegistro}>
                  Crear cuenta
                </button>
              )}
              {sesionCuenta && (
                <button className="barra__cuenta" type="button" aria-expanded={panel === 'sesion'}
                  aria-controls={panel === 'sesion' ? 'sesion' : undefined}
                  onClick={() => setPanel('sesion')} ref={botonSesion}>
                  Iniciar sesión
                </button>
              )}
              {!registrarCuenta && !sesionCuenta && <span>Muro estudiantil</span>}
            </div>
          )}
        </div>
      </header>
      <main className="marco pagina" id="contenido" tabIndex={-1}>
        {!mostrarDetalle && (
          <div className="portada">
            <h1>El Pasillo<span>.</span></h1>
            <p>Preguntas de clase, avances de proyectos y avisos para la comunidad estudiantil.</p>
          </div>
        )}
        {error && !panel && (
          <p className="sesion__aviso" role="status">No se pudo recuperar la sesión. Vuelve a iniciarla.</p>
        )}
        {perfil && salida === 'error' && (
          <p className="sesion__aviso" role="alert">No se pudo cerrar la sesión. Inténtalo otra vez.</p>
        )}
        {!perfil && !panel && salida === 'confirmada' && (
          <p className="sesion__confirmacion" role="status">Sesión cerrada.</p>
        )}
        {!perfil && panel === 'registro' && (
          <FormularioRegistro registrarCuenta={registrarCuenta} cerrar={cerrarPanel} />
        )}
        {!perfil && panel === 'sesion' && (
          <FormularioSesion sesionCuenta={sesionCuenta} cerrar={cerrarPanel} />
        )}
        {(!mostrarDetalle || muroVisitado) && (
          <div hidden={mostrarDetalle}>
            {perfil && (panel === 'publicacion' || panel === 'edicion') && (
              <EditorPublicacion key={publicacionEnEdicion?.id ?? 'nueva'}
                perfil={perfil} publicacion={publicacionEnEdicion} temaInicial={temaActivo}
                publicarEnMuro={publicarEnMuro} editarPublicacion={editarPublicacion}
                cerrar={cerrarPanel} alPublicar={confirmarPublicacion} alEditar={confirmarEdicion}
                bloqueado={cerrandoSesion} alCambiarEnvio={setGuardandoCambios} />
            )}
            {(ultimaPublicacion.confirmar || avisoEdicion) && (
              <p className="publicacion-confirmada" role="status" tabIndex={-1} ref={confirmacionPublicacion}>
                {avisoEdicion ? 'Publicación actualizada.' : 'Tu publicación ya está en el muro.'}
              </p>
            )}
            <MuroPublico temaActivo={temaActivo} seleccionarTema={seleccionarTema} revision={revisionMuro}
              consultarMuro={consultarMuro} autorUid={perfil?.uid}
              alAbrirPublicacion={consultarPublicacion ? abrirDetalle : undefined}
              alEditar={editarPublicacion ? abrirEdicion : undefined}
              edicionBloqueada={guardandoCambios || cerrandoSesion} publicacionEditada={publicacionEditada}
              eliminarDelMuro={eliminarPublicacion && perfil
                ? (publicacion) => eliminarPublicacion.ejecutar({ publicacion, perfil })
                : undefined}
              eliminacionBloqueada={Boolean(panel) || guardandoCambios || cerrandoSesion}
              alEliminar={quitarAvisosDePublicacion} alCambiarEnvio={setGuardandoCambios} />
          </div>
        )}
        {mostrarDetalle && (
          <DetallePublicacion key={detalleId} id={detalleId}
            consultarPublicacion={consultarPublicacion} volverAlMuro={seguirEnlace} enfocarTitulo={muroVisitado}
            comentariosPublicacion={comentariosPublicacion} perfil={perfil} abrirSesion={() => setPanel('sesion')}
            bloqueado={cerrandoSesion} alCambiarEnvio={setGuardandoCambios} />
        )}
      </main>
      <footer className="marco pie">Proyecto de Programación Web · ITLA</footer>
    </>
  )
}
