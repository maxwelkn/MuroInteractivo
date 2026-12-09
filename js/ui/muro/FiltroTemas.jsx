import { TEMAS_MURO } from '../../domain/BorradorPublicacion.js'

export function FiltroTemas({ temaActivo, seleccionarTema }) {
  return (
    <div className="temas">
      <fieldset aria-controls="muro-publicaciones">
        <legend>Temas</legend>
        <div className="temas__opciones">
          {[null, ...TEMAS_MURO].map((tema) => (
            <label className="temas__opcion" key={tema ?? 'todas'}>
              <input
                type="radio"
                name="filtro-tema"
                value={tema ?? ''}
                checked={tema === temaActivo}
                onChange={() => seleccionarTema(tema)}
              />
              <span>{tema ?? 'Todas'}</span>
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  )
}
