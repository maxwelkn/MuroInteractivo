import { doc, getDoc, runTransaction, serverTimestamp, setDoc } from 'firebase/firestore/lite'
import { ErrorPublicacion } from '../../domain/BorradorPublicacion.js'

function coincide(documento, cambios) {
  return Object.entries(cambios).every(([campo, valor]) => documento[campo] === valor)
}

export class RepositorioPublicacionesFirestore {
  #obtenerFirestore

  constructor(obtenerFirestore) {
    this.#obtenerFirestore = obtenerFirestore
  }

  async crear(id, publicacion) {
    const referencia = doc(this.#obtenerFirestore(), 'publicaciones', id)

    try {
      await setDoc(referencia, { ...publicacion, creadaEn: serverTimestamp() })
    } catch (error) {
      // Una respuesta perdida puede coincidir con una escritura que sí llegó a Firestore.
      const existente = (await getDoc(referencia).catch(() => null))?.data()
      if (!existente || !coincide(existente, publicacion)) {
        throw error
      }
    }
    return id
  }

  editar(id, versionBase, edicion) {
    const firestore = this.#obtenerFirestore()
    const referencia = doc(firestore, 'publicaciones', id)

    return runTransaction(firestore, async (transaccion) => {
      const datos = (await transaccion.get(referencia)).data()
      if (!datos) throw new ErrorPublicacion('La publicación ya no está disponible.')

      const versionActual = datos.version ?? 0
      if (coincide(datos, edicion)) return versionActual
      if (versionActual !== versionBase) {
        throw new ErrorPublicacion('La publicación cambió mientras la editabas. Recarga el muro antes de guardar.')
      }

      const version = versionActual + 1
      transaccion.update(referencia, { ...edicion, version, editadaEn: serverTimestamp() })
      return version
    })
  }

  eliminar(id, versionBase) {
    const firestore = this.#obtenerFirestore()
    const referencia = doc(firestore, 'publicaciones', id)

    return runTransaction(firestore, async (transaccion) => {
      const datos = (await transaccion.get(referencia)).data()
      if (!datos) return
      if ((datos.version ?? 0) !== versionBase) {
        throw new ErrorPublicacion('La publicación cambió. Recarga el muro antes de eliminarla.')
      }

      transaccion.delete(referencia)
    })
  }
}
