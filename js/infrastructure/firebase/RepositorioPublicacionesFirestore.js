import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore/lite'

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
      if (!existente || !Object.entries(publicacion).every(([campo, valor]) => existente[campo] === valor)) {
        throw error
      }
    }
    return id
  }
}
