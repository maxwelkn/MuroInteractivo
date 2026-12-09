import { ErrorPublicacion } from '../domain/BorradorPublicacion.js'

export class EliminarPublicacion {
  #repositorio

  constructor(repositorio) {
    this.#repositorio = repositorio
  }

  ejecutar({ publicacion, perfil }) {
    if (!publicacion.esDe(perfil?.uid)) {
      throw new ErrorPublicacion('Solo puedes eliminar tus propias publicaciones.')
    }

    return this.#repositorio.eliminar(publicacion.id, publicacion.version)
  }
}
