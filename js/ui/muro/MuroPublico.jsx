import { FiltroTemas } from './FiltroTemas.jsx'
import { ListaMuro } from './ListaMuro.jsx'
import '../../../css/temas.css'

export function MuroPublico({ temaActivo = null, seleccionarTema, revision = 0, ...props }) {
  return (
    <div className={seleccionarTema ? 'muro-distribucion' : undefined}>
      {seleccionarTema && <FiltroTemas temaActivo={temaActivo} seleccionarTema={seleccionarTema} />}
      <ListaMuro key={`${temaActivo ?? 'todas'}-${revision}`} temaActivo={temaActivo} {...props} />
    </div>
  )
}
