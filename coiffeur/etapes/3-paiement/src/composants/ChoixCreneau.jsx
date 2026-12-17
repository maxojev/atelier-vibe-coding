// Choix du jour et de l'heure : on voit tout de suite ce qui est libre, pris ou fermé.
import { formatJour, partiesJour, etatDuJour } from '../creneaux.js'

export default function ChoixCreneau({ jours, service, rendezVous, fermetures, date, heure, onDate, onHeure }) {
  const etats = Object.fromEntries(jours.map((j) => [j, etatDuJour(j, service.duree, rendezVous, fermetures)]))
  // Page restée ouverte après minuit : le jour choisi n'est plus proposé, on montre le premier jour.
  const etat = etats[date] ?? etats[jours[0]]
  const matin = etat.tous.filter((h) => h < '12:00')
  const apresMidi = etat.tous.filter((h) => h >= '12:00')

  const caseHeure = (h) => {
    const libre = etat.libres.includes(h)
    return (
      <button
        key={h}
        disabled={!libre}
        onClick={() => onHeure(h)}
        aria-pressed={h === heure}
        aria-label={libre ? h.replace(':', 'h') : `${h.replace(':', 'h')}, déjà pris`}
        className={`choix py-2.5 text-sm ${h === heure ? 'choix-actif' : ''} ${libre ? '' : 'indisponible line-through'}`}
      >
        {h.replace(':', 'h')}
      </button>
    )
  }

  return (
    <div>
      <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-6 md:px-0">
        {jours.map((j) => {
          const { jour, numero, mois } = partiesJour(j)
          const e = etats[j]
          const indisponible = e.ferme || e.libres.length === 0
          return (
            <button
              key={j}
              onClick={() => onDate(j)}
              aria-pressed={j === date}
              aria-label={`${formatJour(j)}, ${e.ferme ? 'fermé' : e.libres.length === 0 ? 'complet' : `${e.libres.length} créneaux libres`}`}
              className={`choix flex w-[4.5rem] shrink-0 flex-col items-center py-3 md:w-auto ${j === date ? 'choix-actif' : indisponible ? 'indisponible' : ''}`}
            >
              <span className="text-xs">{jour}</span>
              <span className="text-xl font-semibold">{numero}</span>
              <span className="text-xs">{mois}</span>
              <span className="mt-1 text-[11px]">{e.ferme ? 'Fermé' : e.libres.length === 0 ? 'Complet' : `${e.libres.length} libres`}</span>
            </button>
          )
        })}
      </div>

      <p className="mt-6 font-medium first-letter:uppercase">{formatJour(date)}</p>

      {etat.ferme && <p className="carte mt-3 p-4 text-sm text-discret">{etat.motif}</p>}
      {!etat.ferme && etat.libres.length === 0 && (
        <p className="carte mt-3 p-4 text-sm text-discret">Plus de place ce jour-là pour ce service. Choisissez un autre jour.</p>
      )}

      {!etat.ferme && etat.libres.length > 0 && (
        <div className="mt-3 flex flex-col gap-5">
          {matin.length > 0 && (
            <div>
              <p className="mb-2 text-sm text-discret">Matin</p>
              <div className="grid grid-cols-4 gap-2 md:grid-cols-6">{matin.map(caseHeure)}</div>
            </div>
          )}
          {apresMidi.length > 0 && (
            <div>
              <p className="mb-2 text-sm text-discret">Après-midi</p>
              <div className="grid grid-cols-4 gap-2 md:grid-cols-6">{apresMidi.map(caseHeure)}</div>
            </div>
          )}
          <p className="text-xs text-discret">Les heures barrées sont déjà prises.</p>
        </div>
      )}
    </div>
  )
}
