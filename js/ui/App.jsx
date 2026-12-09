import { useEffect, useRef, useState } from 'react'
import { FormularioRegistro } from './cuentas/FormularioRegistro.jsx'
import { FormularioSesion } from './cuentas/FormularioSesion.jsx'
import { usarSesion } from './cuentas/usarSesion.js'
import { EditorPublicacion } from './muro/EditorPublicacion.jsx'
import { MuroPublico } from './muro/MuroPublico.jsx'

export function App({ consultarMuro, registrarCuenta, sesionCuenta, publicarEnMuro }) {
  const [panel, setPanel] = useState(null)
  const [ultimaPublicacion, setUltimaPublicacion] = useState({ id: null, confirmar: false })
  const [publicando, setPublicando] = useState(false)
  const { perfil, cargando, error, salida, cerrarSesion } = usarSesion(sesionCuenta)
  const cerrandoSesion = salida === 'cerrando'
  const botonRegistro = useRef(null)
  const botonSesion = useRef(null)
  const botonPublicar = useRef(null)
  const resumenSesion = useRef(null)
  const confirmacionPublicacion = useRef(null)

  useEffect(() => {
    if (perfil && panel === 'sesion') {
      resumenSesion.current?.focus()
      setPanel(null)
    }
  }, [perfil, panel])

  useEffect(() => {
    if (ultimaPublicacion.confirmar) confirmacionPublicacion.current?.focus()
  }, [ultimaPublicacion])

  useEffect(() => {
    if (!perfil && salida === 'confirmada') botonSesion.current?.focus()
  }, [perfil, salida])

  function cerrarPanel() {
    setPanel(null)
    const boton = { registro: botonRegistro, sesion: botonSesion, publicacion: botonPublicar }[panel]
    boton?.current?.focus()
  }

  function abrirEditor() {
    setUltimaPublicacion((anterior) => ({ ...anterior, confirmar: false }))
    setPanel('publicacion')
  }

  function confirmarPublicacion(id) {
    setPanel(null)
    setUltimaPublicacion({ id, confirmar: true })
  }

  async function salir() {
    if (await cerrarSesion()) {
      setPanel(null)
      setUltimaPublicacion((anterior) => ({ ...anterior, confirmar: false }))
    }
  }

  return (
    <>
      <a className="salto" href="#contenido">Ir a las publicaciones</a>
      <header className="barra">
        <div className="marco barra__interior">
          <a className="barra__marca" href="./">
            <span className="marca-grafica" aria-hidden="true" />
            El Pasillo
          </a>
          {perfil && (
            <div className="barra__acciones">
              <span className="barra__sesion" tabIndex={-1} ref={resumenSesion}>Sesión de {perfil.nombre}</span>
              {publicarEnMuro && (
                <button className="barra__cuenta" type="button" aria-expanded={panel === 'publicacion'}
                  aria-controls={panel === 'publicacion' ? 'nueva-publicacion' : undefined}
                  onClick={abrirEditor} ref={botonPublicar} disabled={cerrandoSesion}>
                  Nueva publicación
                </button>
              )}
              <button className="barra__cuenta" type="button" disabled={cerrandoSesion || publicando} onClick={salir}>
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
        <div className="portada">
          <h1>El Pasillo<span>.</span></h1>
          <p>Preguntas de clase, avances de proyectos y avisos para la comunidad estudiantil.</p>
        </div>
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
        {perfil && panel === 'publicacion' && (
          <EditorPublicacion perfil={perfil} publicarEnMuro={publicarEnMuro}
            cerrar={cerrarPanel} alPublicar={confirmarPublicacion}
            bloqueado={cerrandoSesion} alCambiarEnvio={setPublicando} />
        )}
        {ultimaPublicacion.confirmar && (
          <p className="publicacion-confirmada" role="status" tabIndex={-1} ref={confirmacionPublicacion}>
            Tu publicación ya está en el muro.
          </p>
        )}
        <MuroPublico key={ultimaPublicacion.id} consultarMuro={consultarMuro} />
      </main>
      <footer className="marco pie">Proyecto de Programación Web · ITLA</footer>
    </>
  )
}
