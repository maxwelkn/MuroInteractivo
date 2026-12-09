import { normalizarUsuario, usuarioValido } from './Usuario.js'

export class ErrorRegistro extends Error {
  constructor(codigo, mensaje) {
    super(mensaje)
    this.codigo = codigo
  }
}

export function validarRegistro({ usuario, clave, nombre, apellido }) {
  const usuarioNormalizado = normalizarUsuario(usuario)
  const nombres = [nombre.trim(), apellido.trim()]

  if (!usuarioValido(usuarioNormalizado)) {
    throw new ErrorRegistro(
      'usuario_invalido',
      'Usa de 3 a 24 caracteres y empieza por una letra. Puedes usar números, guion y guion bajo.',
    )
  }
  if (nombres.some((valor) => !valor || valor.length > 60 || /[\r\n]/.test(valor))) {
    throw new ErrorRegistro('nombre_invalido', 'Escribe tu nombre y apellido con hasta 60 caracteres cada uno.')
  }
  if (clave.length < 8 || clave.length > 128 || !clave.trim()) {
    throw new ErrorRegistro('clave_invalida', 'La clave debe tener de 8 a 128 caracteres.')
  }

  return { usuario: usuarioNormalizado, clave, nombre: nombres[0], apellido: nombres[1] }
}
