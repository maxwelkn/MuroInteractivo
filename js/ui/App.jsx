import { MuroPublico } from './muro/MuroPublico.jsx'

export function App({ consultarMuro }) {
  return (
    <>
      <a className="salto" href="#contenido">Ir a las publicaciones</a>
      <header className="barra">
        <div className="marco barra__interior">
          <a className="barra__marca" href="./">
            <span className="marca-grafica" aria-hidden="true" />
            El Pasillo
          </a>
          <span>Muro estudiantil</span>
        </div>
      </header>
      <main className="marco pagina" id="contenido" tabIndex={-1}>
        <div className="portada">
          <h1>El Pasillo<span>.</span></h1>
          <p>Preguntas de clase, avances de proyectos y avisos para la comunidad estudiantil.</p>
        </div>
        <MuroPublico consultarMuro={consultarMuro} />
      </main>
      <footer className="marco pie">Proyecto de Programación Web · ITLA</footer>
    </>
  )
}
