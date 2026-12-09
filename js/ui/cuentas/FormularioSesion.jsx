import { useEffect, useRef, useState } from 'react'
import { ErrorInicioSesion } from '../../domain/InicioSesion.js'

export function FormularioSesion({ sesionCuenta, cerrar }) {
  const titulo = useRef(null)
  const [enviando, setEnviando] = useState(false)
  const [mensaje, setMensaje] = useState('')

  useEffect(() => {
    titulo.current?.focus()
  }, [])

  async function ingresar(evento) {
    evento.preventDefault()
    const datos = Object.fromEntries(new FormData(evento.currentTarget))
    setEnviando(true)
    setMensaje('')

    try {
      await sesionCuenta.iniciar(datos)
    } catch (error) {
      setMensaje(error instanceof ErrorInicioSesion
        ? error.message
        : 'No se pudo iniciar sesión. Inténtalo otra vez.')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <section className="registro" id="sesion" aria-labelledby="titulo-sesion">
      <div className="registro__cabecera">
        <h2 id="titulo-sesion" ref={titulo} tabIndex={-1}>Iniciar sesión</h2>
        <button className="registro__enlace" type="button" onClick={cerrar} disabled={enviando}>
          Volver al muro
        </button>
      </div>
      <form className="registro__formulario" onSubmit={ingresar}>
        <div className="registro__campo">
          <label htmlFor="sesion-usuario">Usuario</label>
          <input id="sesion-usuario" name="usuario" autoComplete="username" autoCapitalize="none"
            spellCheck={false} maxLength={24} required />
        </div>
        <div className="registro__campo">
          <label htmlFor="sesion-clave">Clave</label>
          <input id="sesion-clave" name="clave" type="password" autoComplete="current-password"
            maxLength={128} required />
        </div>
        {mensaje && <p className="registro__mensaje registro__mensaje--error" role="alert">{mensaje}</p>}
        <div className="registro__acciones">
          <button className="registro__enviar" type="submit" disabled={enviando}>
            {enviando ? 'Iniciando sesión…' : 'Iniciar sesión'}
          </button>
        </div>
      </form>
    </section>
  )
}
