import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ConsultarMuro } from './application/ConsultarMuro.js'
import { RegistrarCuenta } from './application/RegistrarCuenta.js'
import { SesionCuenta } from './application/SesionCuenta.js'
import { obtenerFirestore, obtenerServiciosRegistro, obtenerServiciosSesion } from './infrastructure/firebase/cliente.js'
import { RepositorioCuentasFirebase } from './infrastructure/firebase/RepositorioCuentasFirebase.js'
import { RepositorioMuroFirestore } from './infrastructure/firebase/RepositorioMuroFirestore.js'
import { RepositorioSesionFirebase } from './infrastructure/firebase/RepositorioSesionFirebase.js'
import { App } from './ui/App.jsx'
import '../css/muro.css'
import '../css/registro.css'
import '../css/sesion.css'

const repositorioMuro = new RepositorioMuroFirestore(obtenerFirestore)
const consultarMuro = new ConsultarMuro(repositorioMuro)
const repositorioCuentas = new RepositorioCuentasFirebase(obtenerServiciosRegistro)
const registrarCuenta = new RegistrarCuenta(repositorioCuentas)
const repositorioSesion = new RepositorioSesionFirebase(obtenerServiciosSesion)
const sesionCuenta = new SesionCuenta(repositorioSesion)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App consultarMuro={consultarMuro} registrarCuenta={registrarCuenta} sesionCuenta={sesionCuenta} />
  </StrictMode>,
)
