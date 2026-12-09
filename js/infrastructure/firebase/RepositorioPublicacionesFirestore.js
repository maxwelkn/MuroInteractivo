import { doc, runTransaction, serverTimestamp } from 'firebase/firestore/lite'
import { ErrorPublicacion } from '../../domain/BorradorPublicacion.js'
import { coincidenCampos, guardarConConfirmacion } from './guardarConConfirmacion.js'

export class RepositorioPublicacionesFirestore {
  #obtenerFirestore

  constructor(obtenerFirestore) {
    this.#obtenerFirestore = obtenerFirestore
  }

  async crear(id, publicacion) {
    const referencia = doc(this.#obtenerFirestore(), 'publicaciones', id)
    await guardarConConfirmacion(referencia, publicacion, 'creadaEn')
    return id
  }

  editar(id, versionBase, edicion) {
    const firestore = this.#obtenerFirestore()
    const referencia = doc(firestore, 'publicaciones', id)

    return runTransaction(firestore, async (transaccion) => {
      const datos = (await transaccion.get(referencia)).data()
      if (!datos) throw new ErrorPublicacion('La publicación ya no está disponible.')

      const versionActual = datos.version ?? 0
      if (coincidenCampos(datos, edicion)) return versionActual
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

      transaccion.set(doc(firestore, 'publicacionesEliminadas', id), { eliminadaEn: serverTimestamp() })
      transaccion.delete(referencia)
    })
  }
}
