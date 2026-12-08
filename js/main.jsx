import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ConsultarMuro } from './application/ConsultarMuro.js'
import { obtenerFirestore } from './infrastructure/firebase/cliente.js'
import { RepositorioMuroFirestore } from './infrastructure/firebase/RepositorioMuroFirestore.js'
import { App } from './ui/App.jsx'
import '../css/muro.css'

const repositorioMuro = new RepositorioMuroFirestore(obtenerFirestore)
const consultarMuro = new ConsultarMuro(repositorioMuro)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App consultarMuro={consultarMuro} />
  </StrictMode>,
)
