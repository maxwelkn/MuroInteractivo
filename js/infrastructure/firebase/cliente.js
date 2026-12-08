import { initializeApp } from 'firebase/app'
import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore/lite'

let firestore

export function obtenerFirestore() {
  if (firestore) return firestore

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

  const app = initializeApp(configuracion)
  const baseDeDatos = getFirestore(app)
  if (usarEmulador) connectFirestoreEmulator(baseDeDatos, '127.0.0.1', 8080)

  firestore = baseDeDatos
  return firestore
}
