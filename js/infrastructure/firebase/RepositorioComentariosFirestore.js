import { collection, doc, getDocs, limit, orderBy, query, startAfter } from 'firebase/firestore/lite'
import { Comentario } from '../../domain/Comentario.js'
import { guardarConConfirmacion } from './guardarConConfirmacion.js'

export class RepositorioComentariosFirestore {
  #obtenerFirestore

  constructor(obtenerFirestore) {
    this.#obtenerFirestore = obtenerFirestore
  }

  #comentarios(publicacionId) {
    return collection(this.#obtenerFirestore(), 'publicaciones', publicacionId, 'comentarios')
  }

  async listar(publicacionId, { cursor, cantidad }) {
    const restricciones = [orderBy('creadoEn', 'desc'), limit(cantidad + 1)]
    if (cursor) restricciones.push(startAfter(cursor))
    const { docs } = await getDocs(query(this.#comentarios(publicacionId), ...restricciones))
    const pagina = docs.slice(0, cantidad)

    return {
      comentarios: pagina.map((documento) => {
        const { mensaje, autorNombre, creadoEn } = documento.data()
        return new Comentario({ id: documento.id, mensaje, autorNombre, creadoEn: creadoEn.toDate() })
      }),
      cursor: docs.length > cantidad ? pagina.at(-1) : null,
    }
  }

  agregar(publicacionId, id, comentario) {
    return guardarConConfirmacion(doc(this.#comentarios(publicacionId), id), comentario, 'creadoEn')
  }
}
