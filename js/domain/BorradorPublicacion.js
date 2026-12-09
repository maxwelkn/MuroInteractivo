export const TEMAS_MURO = Object.freeze(['Clases', 'Proyectos', 'Avisos', 'Vida estudiantil'])
export const MAXIMO_TITULO = 100
export const MAXIMO_CONTENIDO = 1600

export class ErrorPublicacion extends Error {}

export function validarBorrador({ titulo, tema, contenido }) {
  const tituloLimpio = titulo.trim()
  const contenidoLimpio = contenido.trim()

  if (!tituloLimpio || tituloLimpio.length > MAXIMO_TITULO || /[\r\n]/.test(tituloLimpio)) {
    throw new ErrorPublicacion(`Escribe un título de hasta ${MAXIMO_TITULO} caracteres.`)
  }
  if (!contenidoLimpio || contenidoLimpio.length > MAXIMO_CONTENIDO) {
    throw new ErrorPublicacion(`Escribe un mensaje de hasta ${MAXIMO_CONTENIDO} caracteres.`)
  }
  if (!TEMAS_MURO.includes(tema)) {
    throw new ErrorPublicacion('Elige un tema para la publicación.')
  }

  return { titulo: tituloLimpio, tema, contenido: contenidoLimpio }
}
