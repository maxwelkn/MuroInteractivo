import { validarInicioSesion } from '../domain/InicioSesion.js'

export class SesionCuenta {
  #repositorio

  constructor(repositorio) {
    this.#repositorio = repositorio
  }

  iniciar(datos) {
    return this.#repositorio.iniciar(validarInicioSesion(datos))
  }

  cerrar() {
    return this.#repositorio.cerrar()
  }

  observar(avisar, informarError) {
    return this.#repositorio.observar(avisar, informarError)
  }
}
