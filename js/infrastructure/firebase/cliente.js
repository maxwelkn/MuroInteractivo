import { initializeApp } from 'firebase/app'
import {
  browserSessionPersistence, connectAuthEmulator, initializeAuth, inMemoryPersistence,
} from 'firebase/auth'
import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore/lite'

let firestore
let serviciosRegistro
let serviciosSesion

function configuracionFirebase() {
  const usarEmulador = import.meta.env.DEV && !import.meta.env.VITE_FIREBASE_PROJECT_ID
  const configuracion = usarEmulador
    ? { projectId: 'demo-el-pasillo', apiKey: 'demo', appId: 'demo-el-pasillo' }
    : {
        apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
        authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
        projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
        appId: import.meta.env.VITE_FIREBASE_APP_ID,
      }

  if (Object.values(configuracion).some((valor) => !valor)) {
    throw new Error('Faltan los datos de configuración de Firebase.')
  }

  return { configuracion, usarEmulador }
}

function crearFirestore(app, usarEmulador) {
  const baseDeDatos = getFirestore(app)
  if (usarEmulador) connectFirestoreEmulator(baseDeDatos, '127.0.0.1', 8080)
  return baseDeDatos
}

function crearAuth(app, usarEmulador, persistence) {
  const auth = initializeAuth(app, { persistence })
  if (usarEmulador) connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
  return auth
}

export function obtenerFirestore() {
  if (firestore) return firestore

  const { configuracion, usarEmulador } = configuracionFirebase()
  firestore = crearFirestore(initializeApp(configuracion), usarEmulador)
  return firestore
}

export function obtenerServiciosRegistro() {
  if (serviciosRegistro) return serviciosRegistro

  const { configuracion, usarEmulador } = configuracionFirebase()
  const app = initializeApp(configuracion, 'registro')
  const auth = crearAuth(app, usarEmulador, inMemoryPersistence)

  serviciosRegistro = { auth, firestore: crearFirestore(app, usarEmulador) }
  return serviciosRegistro
}

export function obtenerServiciosSesion() {
  if (serviciosSesion) return serviciosSesion

  const { configuracion, usarEmulador } = configuracionFirebase()
  const app = initializeApp(configuracion)
  const auth = crearAuth(app, usarEmulador, [browserSessionPersistence, inMemoryPersistence])
  serviciosSesion = { auth, firestore: obtenerFirestore() }
  return serviciosSesion
}
