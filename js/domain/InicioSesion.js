import { normalizarUsuario, usuarioValido } from './Usuario.js'

export class ErrorInicioSesion extends Error {}

export function validarInicioSesion({ usuario, clave }) {
  const usuarioNormalizado = normalizarUsuario(usuario)
  if (!usuarioValido(usuarioNormalizado) || !clave || clave.length > 128) {
    throw credencialesIncorrectas()
  }
  return { usuario: usuarioNormalizado, clave }
}

export function credencialesIncorrectas() {
  return new ErrorInicioSesion('Revisa tu usuario y tu clave e inténtalo otra vez.')
}
