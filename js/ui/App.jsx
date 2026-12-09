import { useRef, useState } from 'react'
import { FormularioRegistro } from './cuentas/FormularioRegistro.jsx'
import { MuroPublico } from './muro/MuroPublico.jsx'

export function App({ consultarMuro, registrarCuenta }) {
  const [registroAbierto, setRegistroAbierto] = useState(false)
  const botonRegistro = useRef(null)

  function cerrarRegistro() {
    setRegistroAbierto(false)
    botonRegistro.current?.focus()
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
          {registrarCuenta ? (
            <button
              className="barra__cuenta"
              type="button"
              aria-expanded={registroAbierto}
              aria-controls={registroAbierto ? 'registro' : undefined}
              onClick={() => setRegistroAbierto(true)}
              ref={botonRegistro}
            >
              Crear cuenta
            </button>
          ) : <span>Muro estudiantil</span>}
        </div>
      </header>
      <main className="marco pagina" id="contenido" tabIndex={-1}>
        <div className="portada">
          <h1>El Pasillo<span>.</span></h1>
          <p>Preguntas de clase, avances de proyectos y avisos para la comunidad estudiantil.</p>
        </div>
        {registroAbierto && <FormularioRegistro registrarCuenta={registrarCuenta} cerrar={cerrarRegistro} />}
        <MuroPublico consultarMuro={consultarMuro} />
      </main>
      <footer className="marco pie">Proyecto de Programación Web · ITLA</footer>
    </>
  )
}
