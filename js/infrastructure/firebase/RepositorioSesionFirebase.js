import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore/lite'
import { ErrorInicioSesion, credencialesIncorrectas } from '../../domain/InicioSesion.js'
import { correoDeUsuario, esErrorDeCredenciales } from './identidadCuenta.js'

export class RepositorioSesionFirebase {
  #obtenerServicios
  #consultaPerfil

  constructor(obtenerServicios) {
    this.#obtenerServicios = obtenerServicios
  }

  async iniciar({ usuario, clave }) {
    const { auth, firestore } = this.#obtenerServicios()
    let credencial

    try {
      credencial = await signInWithEmailAndPassword(auth, correoDeUsuario(usuario), clave)
    } catch (error) {
      if (esErrorDeCredenciales(error)) throw credencialesIncorrectas()
      throw error
    }

    return this.#cargarPerfil(firestore, credencial.user.uid)
  }

  async cerrar() {
    const { auth } = this.#obtenerServicios()
    await signOut(auth)
    this.#consultaPerfil = undefined
  }

  observar(avisar, informarError) {
    const { auth, firestore } = this.#obtenerServicios()
    let revision = 0
    const cancelar = onAuthStateChanged(auth, async (user) => {
      const turno = ++revision
      if (!user) {
        this.#consultaPerfil = undefined
        avisar(null)
        return
      }

      try {
        const perfil = await this.#cargarPerfil(firestore, user.uid)
        if (turno === revision) avisar(perfil)
      } catch (error) {
        if (turno !== revision) return
        informarError(error)
        if (auth.currentUser?.uid === user.uid) {
          await signOut(auth).catch(informarError)
        }
      }
    })

    return () => {
      revision += 1
      cancelar()
    }
  }

  #cargarPerfil(firestore, uid) {
    if (this.#consultaPerfil?.uid === uid) return this.#consultaPerfil.promesa

    // El inicio de sesión y el observador comparten la misma lectura.
    const promesa = getDoc(doc(firestore, 'perfiles', uid)).then((documento) => {
      if (!documento.exists()) {
        throw new ErrorInicioSesion('Completa el registro con el mismo usuario y clave antes de iniciar sesión.')
      }
      return { ...documento.data(), uid }
    })
    this.#consultaPerfil = { uid, promesa }
    return promesa
  }
}
