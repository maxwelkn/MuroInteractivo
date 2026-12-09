import {
  collection, getDocs, limit, orderBy, query, startAfter, where,
} from 'firebase/firestore/lite'
import { Publicacion } from '../../domain/Publicacion.js'

export class RepositorioMuroFirestore {
  #obtenerFirestore

  constructor(obtenerFirestore) {
    this.#obtenerFirestore = obtenerFirestore
  }

  async listar({ cursor, tema, cantidad }) {
    const publicaciones = collection(this.#obtenerFirestore(), 'publicaciones')
    const restricciones = [orderBy('creadaEn', 'desc'), limit(cantidad + 1)]
    if (tema) restricciones.push(where('tema', '==', tema))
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
          autorUid: datos.autorUid,
          tema: datos.tema,
          creadaEn: datos.creadaEn.toDate(),
          version: datos.version,
        })
      }),
      cursor: docs.length > cantidad ? pagina.at(-1) : null,
    }
  }
}
