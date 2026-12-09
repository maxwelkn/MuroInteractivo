const formatoFecha = new Intl.DateTimeFormat('es-DO', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'America/Santo_Domingo',
})

export function EntradaMuro({
  publicacion, referenciaTitulo, alEditar, alEliminar, edicionBloqueada, eliminacionBloqueada,
}) {
  const { autorNombre, contenido, fechaIso, tema, titulo, version } = publicacion
  return (
    <li className="entrada">
      <article className="publicacion">
        <div className="publicacion__metadatos">
          <time dateTime={fechaIso}>{formatoFecha.format(new Date(fechaIso))}</time>
          <span className="publicacion__tema">{tema}</span>
        </div>
        <h3 ref={referenciaTitulo} tabIndex={-1}>{titulo}</h3>
        <p className="publicacion__contenido">{contenido}</p>
        <div className="publicacion__pie">
          <p className="publicacion__firma">{autorNombre}</p>
          {version > 0 && <span className="publicacion__marca">Editada</span>}
          {(alEditar || alEliminar) && (
            <div className="publicacion__acciones">
              {alEditar && (
                <button className="publicacion__accion" type="button" aria-label={`Editar: ${titulo}`}
                  disabled={edicionBloqueada} onClick={(evento) => alEditar(publicacion, evento.currentTarget)}>
                  Editar
                </button>
              )}
              {alEliminar && (
                <button className="publicacion__accion publicacion__accion--eliminar" type="button"
                  aria-label={`Eliminar: ${titulo}`} disabled={eliminacionBloqueada}
                  onClick={(evento) => alEliminar(publicacion, evento.currentTarget)}>
                  Eliminar
                </button>
              )}
            </div>
          )}
        </div>
      </article>
    </li>
  )
}
