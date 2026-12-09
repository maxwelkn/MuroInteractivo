import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ConsultarMuro } from './application/ConsultarMuro.js'
import { RegistrarCuenta } from './application/RegistrarCuenta.js'
import { obtenerFirestore, obtenerServiciosRegistro } from './infrastructure/firebase/cliente.js'
import { RepositorioCuentasFirebase } from './infrastructure/firebase/RepositorioCuentasFirebase.js'
import { RepositorioMuroFirestore } from './infrastructure/firebase/RepositorioMuroFirestore.js'
import { App } from './ui/App.jsx'
import '../css/muro.css'
import '../css/registro.css'

const repositorioMuro = new RepositorioMuroFirestore(obtenerFirestore)
const consultarMuro = new ConsultarMuro(repositorioMuro)
const repositorioCuentas = new RepositorioCuentasFirebase(obtenerServiciosRegistro)
const registrarCuenta = new RegistrarCuenta(repositorioCuentas)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App consultarMuro={consultarMuro} registrarCuenta={registrarCuenta} />
  </StrictMode>,
)
