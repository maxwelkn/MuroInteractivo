const DOMINIO_INTERNO = 'cuentas.el-pasillo.invalid'

const CODIGOS_CREDENCIALES_INVALIDAS = [
  'auth/invalid-credential',
  'auth/invalid-login-credentials',
  'auth/user-not-found',
  'auth/wrong-password',
  'auth/user-disabled',
]

export function correoDeUsuario(usuarioNormalizado) {
  return `${usuarioNormalizado}@${DOMINIO_INTERNO}`
}

export function esErrorDeCredenciales(error) {
  return CODIGOS_CREDENCIALES_INVALIDAS.includes(error.code)
}
