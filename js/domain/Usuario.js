export function normalizarUsuario(usuario) {
  return usuario.trim().toLowerCase()
}

export function usuarioValido(usuario) {
  return /^[a-z][a-z0-9_-]{2,23}$/.test(usuario)
}
