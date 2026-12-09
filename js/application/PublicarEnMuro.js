import { ErrorPublicacion, validarBorrador } from '../domain/BorradorPublicacion.js'

export class PublicarEnMuro {
  #repositorio

  constructor(repositorio) {
    this.#repositorio = repositorio
  }

  ejecutar({ id, borrador, perfil }) {
    if (!perfil?.uid) throw new ErrorPublicacion('Inicia sesión para publicar en el muro.')

    return this.#repositorio.crear(id, {
      ...validarBorrador(borrador),
      autorUid: perfil.uid,
      autorNombre: `${perfil.nombre} ${perfil.apellido}`,
    })
  }
}
