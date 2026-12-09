export class Publicacion {
  #fechaIso

  constructor({ id, titulo, contenido, autorNombre, autorUid = null, tema, creadaEn, version = 0 }) {
    this.id = id
    this.titulo = titulo
    this.contenido = contenido
    this.autorNombre = autorNombre
    this.autorUid = autorUid
    this.tema = tema
    this.version = version
    this.#fechaIso = creadaEn.toISOString()
    Object.freeze(this)
  }

  get fechaIso() {
    return this.#fechaIso
  }

  esDe(uid) {
    return Boolean(uid) && this.autorUid === uid
  }

  conEdicion(borrador, version) {
    return new Publicacion({ ...this, ...borrador, version, creadaEn: new Date(this.#fechaIso) })
  }
}
