export const PUBLICACIONES_POR_PAGINA = 8

export class ConsultarMuro {
  #repositorio

  constructor(repositorio) {
    this.#repositorio = repositorio
  }

  ejecutar(cursor = null) {
    return this.#repositorio.listar({ cursor, cantidad: PUBLICACIONES_POR_PAGINA })
  }
}
