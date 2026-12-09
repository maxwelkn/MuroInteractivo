import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { doc, runTransaction } from 'firebase/firestore/lite'
import { ErrorRegistro } from '../../domain/RegistroCuenta.js'
import { correoDeUsuario } from './identidadCuenta.js'

const CREDENCIAL_INVALIDA = [
  'auth/invalid-credential',
  'auth/invalid-login-credentials',
  'auth/user-not-found',
  'auth/wrong-password',
]

function usuarioOcupado() {
  return new ErrorRegistro('usuario_ocupado', 'Ese nombre de usuario ya está en uso. Elige otro.')
}

async function obtenerCredencialDeRegistro(auth, correo, clave) {
  try {
    return await createUserWithEmailAndPassword(auth, correo, clave)
  } catch (error) {
    if (error.code !== 'auth/email-already-in-use') throw error
  }

  // Si se creó la cuenta y falló Firestore, su titular puede completar el perfil.
  try {
    return await signInWithEmailAndPassword(auth, correo, clave)
  } catch (error) {
    if (CREDENCIAL_INVALIDA.includes(error.code)) throw usuarioOcupado()
    throw error
  }
}

export class RepositorioCuentasFirebase {
  #obtenerServicios

  constructor(obtenerServicios) {
    this.#obtenerServicios = obtenerServicios
  }

  async registrar({ usuario, clave, nombre, apellido }) {
    const { auth, firestore } = this.#obtenerServicios()
    const { user } = await obtenerCredencialDeRegistro(auth, correoDeUsuario(usuario), clave)

    try {
      const referencia = doc(firestore, 'perfiles', user.uid)
      await runTransaction(firestore, async (transaccion) => {
        const perfil = await transaccion.get(referencia)
        if (perfil.exists()) throw usuarioOcupado()
        transaccion.set(referencia, { usuario, nombre, apellido })
      })
      return usuario
    } finally {
      await signOut(auth)
    }
  }
}
