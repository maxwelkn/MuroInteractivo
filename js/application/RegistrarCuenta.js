import { validarRegistro } from '../domain/RegistroCuenta.js'

export class RegistrarCuenta {
  #repositorio

  constructor(repositorio) {
    this.#repositorio = repositorio
  }

  ejecutar(datos) {
    return this.#repositorio.registrar(validarRegistro(datos))
  }
}
