import { useEffect, useRef, useState } from 'react'
import { ErrorRegistro } from '../../domain/RegistroCuenta.js'

export function FormularioRegistro({ registrarCuenta, cerrar }) {
  const titulo = useRef(null)
  const confirmacion = useRef(null)
  const [enviando, setEnviando] = useState(false)
  const [mensaje, setMensaje] = useState('')
  const [usuarioCreado, setUsuarioCreado] = useState('')

  useEffect(() => {
    if (usuarioCreado) confirmacion.current?.focus()
    else titulo.current?.focus()
  }, [usuarioCreado])

  async function guardar(evento) {
    evento.preventDefault()
    const datos = Object.fromEntries(new FormData(evento.currentTarget))
    setEnviando(true)
    setMensaje('')

    try {
      setUsuarioCreado(await registrarCuenta.ejecutar(datos))
    } catch (error) {
      setMensaje(error instanceof ErrorRegistro
        ? error.message
        : 'No se pudo crear la cuenta. Inténtalo otra vez.')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <section className="registro" id="registro" aria-labelledby="titulo-registro">
      <div className="registro__cabecera">
        <h2 id="titulo-registro" ref={titulo} tabIndex={-1}>Crear cuenta</h2>
        <button className="registro__enlace" type="button" onClick={cerrar} disabled={enviando}>
          Volver al muro
        </button>
      </div>
      {usuarioCreado ? (
        <p className="registro__mensaje" role="status" ref={confirmacion} tabIndex={-1}>
          Cuenta creada para <strong>{usuarioCreado}</strong>.
        </p>
      ) : (
        <form className="registro__formulario" onSubmit={guardar}>
          <div className="registro__campo">
            <label htmlFor="registro-nombre">Nombre</label>
            <input id="registro-nombre" name="nombre" autoComplete="given-name" maxLength={60} required />
          </div>
          <div className="registro__campo">
            <label htmlFor="registro-apellido">Apellido</label>
            <input id="registro-apellido" name="apellido" autoComplete="family-name" maxLength={60} required />
          </div>
          <div className="registro__campo">
            <label htmlFor="registro-usuario">Usuario</label>
            <input id="registro-usuario" name="usuario" autoComplete="username" autoCapitalize="none"
              aria-describedby="ayuda-usuario" spellCheck={false} minLength={3} maxLength={24} required />
            <span id="ayuda-usuario">De 3 a 24 caracteres. Empieza con una letra sin tilde.</span>
          </div>
          <div className="registro__campo">
            <label htmlFor="registro-clave">Clave</label>
            <input id="registro-clave" name="clave" type="password" autoComplete="new-password"
              aria-describedby="ayuda-clave" minLength={8} maxLength={128} required />
            <span id="ayuda-clave">Usa al menos 8 caracteres.</span>
          </div>
          {mensaje && <p className="registro__mensaje registro__mensaje--error" role="alert">{mensaje}</p>}
          <div className="registro__acciones">
            <button className="registro__enviar" type="submit" disabled={enviando}>
              {enviando ? 'Creando cuenta…' : 'Crear cuenta'}
            </button>
          </div>
        </form>
      )}
    </section>
  )
}
