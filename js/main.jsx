import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ComentariosPublicacion } from './application/ComentariosPublicacion.js'
import { ConsultarMuro } from './application/ConsultarMuro.js'
import { ConsultarPublicacion } from './application/ConsultarPublicacion.js'
import { EditarPublicacion } from './application/EditarPublicacion.js'
import { EliminarPublicacion } from './application/EliminarPublicacion.js'
import { PublicarEnMuro } from './application/PublicarEnMuro.js'
import { RegistrarCuenta } from './application/RegistrarCuenta.js'
import { SesionCuenta } from './application/SesionCuenta.js'
import { obtenerFirestore, obtenerServiciosRegistro, obtenerServiciosSesion } from './infrastructure/firebase/cliente.js'
import { RepositorioCuentasFirebase } from './infrastructure/firebase/RepositorioCuentasFirebase.js'
import { RepositorioComentariosFirestore } from './infrastructure/firebase/RepositorioComentariosFirestore.js'
import { RepositorioMuroFirestore } from './infrastructure/firebase/RepositorioMuroFirestore.js'
import { RepositorioPublicacionesFirestore } from './infrastructure/firebase/RepositorioPublicacionesFirestore.js'
import { RepositorioSesionFirebase } from './infrastructure/firebase/RepositorioSesionFirebase.js'
import { App } from './ui/App.jsx'
import '../css/muro.css'
import '../css/registro.css'
import '../css/sesion.css'
import '../css/editor-publicacion.css'
import '../css/eliminar-publicacion.css'

const repositorioMuro = new RepositorioMuroFirestore(obtenerFirestore)
const consultarMuro = new ConsultarMuro(repositorioMuro)
const consultarPublicacion = new ConsultarPublicacion(repositorioMuro)
const repositorioComentarios = new RepositorioComentariosFirestore(obtenerFirestore)
const comentariosPublicacion = new ComentariosPublicacion(repositorioComentarios)
const repositorioPublicaciones = new RepositorioPublicacionesFirestore(obtenerFirestore)
const publicarEnMuro = new PublicarEnMuro(repositorioPublicaciones)
const editarPublicacion = new EditarPublicacion(repositorioPublicaciones)
const eliminarPublicacion = new EliminarPublicacion(repositorioPublicaciones)
const repositorioCuentas = new RepositorioCuentasFirebase(obtenerServiciosRegistro)
const registrarCuenta = new RegistrarCuenta(repositorioCuentas)
const repositorioSesion = new RepositorioSesionFirebase(obtenerServiciosSesion)
const sesionCuenta = new SesionCuenta(repositorioSesion)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App consultarMuro={consultarMuro} consultarPublicacion={consultarPublicacion} registrarCuenta={registrarCuenta}
      sesionCuenta={sesionCuenta} publicarEnMuro={publicarEnMuro} editarPublicacion={editarPublicacion}
      eliminarPublicacion={eliminarPublicacion} comentariosPublicacion={comentariosPublicacion} />
  </StrictMode>,
)
