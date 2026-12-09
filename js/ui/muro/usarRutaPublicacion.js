import { useCallback, useEffect, useState } from 'react'

function leerId() {
  return new URLSearchParams(window.location.search).get('publicacion')
}

export function enlacePublicacion(id) {
  return `?publicacion=${encodeURIComponent(id)}`
}

export function usarRutaPublicacion() {
  const [ruta, setRuta] = useState(() => {
    const id = leerId()
    return { id, muroVisitado: id === null }
  })

  const actualizarRuta = useCallback(() => {
    const id = leerId()
    setRuta((anterior) => ({ id, muroVisitado: anterior.muroVisitado || id === null }))
  }, [])

  useEffect(() => {
    window.addEventListener('popstate', actualizarRuta)
    return () => window.removeEventListener('popstate', actualizarRuta)
  }, [actualizarRuta])

  function seguirEnlace(evento) {
    if (evento.defaultPrevented || evento.button !== 0 || evento.metaKey || evento.ctrlKey
      || evento.shiftKey || evento.altKey) {
      return false
    }
    evento.preventDefault()
    window.history.pushState(null, '', evento.currentTarget.href)
    actualizarRuta()
    return true
  }

  return { ...ruta, seguirEnlace }
}
