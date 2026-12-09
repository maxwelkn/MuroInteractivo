const formato = new Intl.DateTimeFormat('es-DO', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'America/Santo_Domingo',
})

export function fechaPublicacion(fechaIso) {
  return formato.format(new Date(fechaIso))
}
