const formatoFecha = new Intl.DateTimeFormat('es-DO', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'America/Santo_Domingo',
})

export function EntradaMuro({ publicacion, referenciaTitulo }) {
  const { autorNombre, contenido, fechaIso, tema, titulo } = publicacion
  return (
    <li className="entrada">
      <article className="publicacion">
        <div className="publicacion__metadatos">
          <time dateTime={fechaIso}>{formatoFecha.format(new Date(fechaIso))}</time>
          <span className="publicacion__tema">{tema}</span>
        </div>
        <h3 ref={referenciaTitulo} tabIndex={-1}>{titulo}</h3>
        <p className="publicacion__contenido">{contenido}</p>
        <p className="publicacion__firma">{autorNombre}</p>
      </article>
    </li>
  )
}
