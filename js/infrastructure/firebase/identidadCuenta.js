const DOMINIO_INTERNO = 'cuentas.el-pasillo.invalid'

export function correoDeUsuario(usuarioNormalizado) {
  return `${usuarioNormalizado}@${DOMINIO_INTERNO}`
}
