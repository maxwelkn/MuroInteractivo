export class ConsultarPublicacion {
  #repositorio

  constructor(repositorio) {
    this.#repositorio = repositorio
  }

  async ejecutar(id) {
    if (typeof id !== 'string' || !id || id.includes('/') || id === '.' || id === '..' || /^__.*__$/s.test(id)
      || new TextEncoder().encode(id).length > 1500) {
      return null
    }
    return this.#repositorio.obtener(id)
  }
}
