import { useEffect, useRef, useState } from 'react'
import { FormularioRegistro } from './cuentas/FormularioRegistro.jsx'
import { FormularioSesion } from './cuentas/FormularioSesion.jsx'
import { usarSesion } from './cuentas/usarSesion.js'
import { MuroPublico } from './muro/MuroPublico.jsx'

export function App({ consultarMuro, registrarCuenta, sesionCuenta }) {
  const [panel, setPanel] = useState(null)
  const { perfil, cargando, error } = usarSesion(sesionCuenta)
  const botonRegistro = useRef(null)
  const botonSesion = useRef(null)
  const resumenSesion = useRef(null)

  useEffect(() => {
    if (perfil && panel === 'sesion') {
      resumenSesion.current?.focus()
      setPanel(null)
    }
  }, [perfil, panel])

  function cerrarPanel() {
    setPanel(null)
    const boton = panel === 'registro' ? botonRegistro : botonSesion
    boton.current?.focus()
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
          {perfil && <span className="barra__sesion" tabIndex={-1} ref={resumenSesion}>Sesión de {perfil.nombre}</span>}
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
        {!perfil && panel === 'registro' && (
          <FormularioRegistro registrarCuenta={registrarCuenta} cerrar={cerrarPanel} />
        )}
        {!perfil && panel === 'sesion' && (
          <FormularioSesion sesionCuenta={sesionCuenta} cerrar={cerrarPanel} />
        )}
        <MuroPublico consultarMuro={consultarMuro} />
      </main>
      <footer className="marco pie">Proyecto de Programación Web · ITLA</footer>
    </>
  )
}
