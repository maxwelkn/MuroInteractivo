import { TEMAS_MURO } from '../domain/BorradorPublicacion.js'

export const PUBLICACIONES_POR_PAGINA = 8

export class ConsultarMuro {
  #repositorio

  constructor(repositorio) {
    this.#repositorio = repositorio
  }

  ejecutar(cursor = null, tema = null) {
    if (tema !== null && !TEMAS_MURO.includes(tema)) throw new RangeError('El tema del muro no existe.')
    return this.#repositorio.listar({ cursor, tema, cantidad: PUBLICACIONES_POR_PAGINA })
  }
}
