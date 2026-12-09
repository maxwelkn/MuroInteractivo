import { ErrorPublicacion, validarBorrador } from '../domain/BorradorPublicacion.js'

export class EditarPublicacion {
  #repositorio

  constructor(repositorio) {
    this.#repositorio = repositorio
  }

  async ejecutar({ publicacion, borrador, perfil }) {
    if (!publicacion.esDe(perfil?.uid)) {
      throw new ErrorPublicacion('Solo puedes editar tus propias publicaciones.')
    }

    const edicion = validarBorrador(borrador)
    const version = await this.#repositorio.editar(publicacion.id, publicacion.version, edicion)
    return publicacion.conEdicion(edicion, version)
  }
}
