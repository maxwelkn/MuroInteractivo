import { ErrorComentario, validarComentario } from '../domain/Comentario.js'

const COMENTARIOS_POR_PAGINA = 8

export class ComentariosPublicacion {
  #repositorio

  constructor(repositorio) {
    this.#repositorio = repositorio
  }

  listar(publicacionId, cursor = null) {
    return this.#repositorio.listar(publicacionId, { cursor, cantidad: COMENTARIOS_POR_PAGINA })
  }

  agregar({ publicacionId, id, mensaje, perfil }) {
    if (!perfil?.uid) throw new ErrorComentario('Inicia sesión para comentar.')

    return this.#repositorio.agregar(publicacionId, id, {
      mensaje: validarComentario(mensaje),
      autorUid: perfil.uid,
      autorNombre: `${perfil.nombre} ${perfil.apellido}`,
    })
  }
}
