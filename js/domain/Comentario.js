export const MAXIMO_COMENTARIO = 800

export class ErrorComentario extends Error {}

export function validarComentario(mensaje) {
  const limpio = mensaje.trim()
  if (!limpio || limpio.length > MAXIMO_COMENTARIO) {
    throw new ErrorComentario(`Escribe un comentario de hasta ${MAXIMO_COMENTARIO} caracteres.`)
  }
  return limpio
}

export class Comentario {
  #fechaIso

  constructor({ id, mensaje, autorNombre, creadoEn }) {
    this.id = id
    this.mensaje = mensaje
    this.autorNombre = autorNombre
    this.#fechaIso = creadoEn.toISOString()
    Object.freeze(this)
  }

  get fechaIso() {
    return this.#fechaIso
  }
}
