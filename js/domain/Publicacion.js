export class Publicacion {
  #fechaIso

  constructor({ id, titulo, contenido, autorNombre, tema, creadaEn }) {
    this.id = id
    this.titulo = titulo
    this.contenido = contenido
    this.autorNombre = autorNombre
    this.tema = tema
    this.#fechaIso = creadaEn.toISOString()
    Object.freeze(this)
  }

  get fechaIso() {
    return this.#fechaIso
  }
}
