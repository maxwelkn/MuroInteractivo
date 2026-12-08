import {
  collection, getDocs, limit, orderBy, query, startAfter,
} from 'firebase/firestore/lite'
import { Publicacion } from '../../domain/Publicacion.js'

export class RepositorioMuroFirestore {
  #obtenerFirestore

  constructor(obtenerFirestore) {
    this.#obtenerFirestore = obtenerFirestore
  }

  async listar({ cursor, cantidad }) {
    const publicaciones = collection(this.#obtenerFirestore(), 'publicaciones')
    const restricciones = [orderBy('creadaEn', 'desc'), limit(cantidad + 1)]
    if (cursor) restricciones.push(startAfter(cursor))

    const { docs } = await getDocs(query(publicaciones, ...restricciones))
    const pagina = docs.slice(0, cantidad)

    return {
      publicaciones: pagina.map((documento) => {
        const datos = documento.data()
        return new Publicacion({
          id: documento.id,
          titulo: datos.titulo,
          contenido: datos.contenido,
          autorNombre: datos.autorNombre,
          tema: datos.tema,
          creadaEn: datos.creadaEn.toDate(),
        })
      }),
      cursor: docs.length > cantidad ? pagina.at(-1) : null,
    }
  }
}
