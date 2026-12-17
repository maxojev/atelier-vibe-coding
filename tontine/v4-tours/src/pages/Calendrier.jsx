// Le calendrier des tours : l'ordre des bénéficiaires (modifiable tant que le tour n'est pas remis) et le bilan.
import { tourEnCours, deplacer, tirerOrdreRestant, bilanMembres, attenduParTour } from '../calcul.js'
import { formatDateCourte } from '../dates.js'
import { formatFCFA } from '../argent.js'

// Dans le tableau, le montant sans « FCFA » (indiqué dans l'en-tête) pour laisser la place aux noms.
const montant = (n) => formatFCFA(n).replace(/ FCFA$/, '')

export default function Calendrier({ tontine, enregistrer }) {
  const enCours = tourEnCours(tontine)
  const nom = (id) => tontine.membres.find((m) => m.id === id)?.nom
  const premierModifiable = tontine.tours.find((t) => !t.remisLe)?.numero

  function tirer() {
    if (window.confirm("Tirer au sort l'ordre des tours qui n'ont pas encore été remis ?")) enregistrer(tirerOrdreRestant(tontine))
  }

  return (
    <section>
      <h1 className="text-3xl font-semibold">Calendrier des tours</h1>
      <p className="mt-1 text-sm text-crayon">
        {tontine.tours.length} tours · caisse de {formatFCFA(attenduParTour(tontine))} à chaque tour
      </p>

      <ol className="page-carnet mt-6">
        {tontine.tours.map((tour) => (
          <li key={tour.numero} className={`ligne-carnet ${tour === enCours ? 'font-semibold' : ''}`} aria-current={tour === enCours ? 'step' : undefined}>
            <span className="chiffre absolute bottom-2.5 left-0 w-10 text-right text-sm text-crayon">{tour.numero}.</span>
            <span className="min-w-0 flex-1 pb-0.5">
              <span className="block break-words">{nom(tour.beneficiaireId)}</span>
              <span className="chiffre block text-xs font-normal text-crayon">
                {tour.remisLe ? `${formatFCFA(tour.montantRemis)} remis le ${formatDateCourte(tour.remisLe)}` : formatDateCourte(tour.date)}
              </span>
            </span>
            {tour.remisLe ? (
              <span className="tampon mb-1 shrink-0">Remis</span>
            ) : (
              <span className="flex shrink-0 gap-2">
                <button
                  onClick={() => enregistrer(deplacer(tontine, tour.numero, 'haut'))}
                  disabled={tour.numero === premierModifiable}
                  aria-label={`Avancer le tour de ${nom(tour.beneficiaireId)}`}
                  className="petit-bouton"
                >
                  ↑
                </button>
                <button
                  onClick={() => enregistrer(deplacer(tontine, tour.numero, 'bas'))}
                  disabled={tour.numero === tontine.tours.length}
                  aria-label={`Reculer le tour de ${nom(tour.beneficiaireId)}`}
                  className="petit-bouton"
                >
                  ↓
                </button>
              </span>
            )}
          </li>
        ))}
      </ol>

      {premierModifiable && (
        <button onClick={tirer} className="bouton-trait mt-6 w-full md:w-auto">
          Tirer au sort l'ordre restant
        </button>
      )}

      <h2 className="mt-12 text-2xl font-semibold">Bilan par membre</h2>
      <p className="mt-1 text-sm text-crayon">Ce que chacun a versé et reçu depuis le début du cycle.</p>
      <table className="feuille chiffre mt-4 w-full text-sm">
        <thead>
          <tr className="text-left text-crayon">
            <th scope="col" className="px-4 py-3 font-normal">
              Membre
            </th>
            <th scope="col" className="px-2 py-3 text-right font-normal">
              Versé (FCFA)
            </th>
            <th scope="col" className="px-4 py-3 text-right font-normal">
              Reçu (FCFA)
            </th>
          </tr>
        </thead>
        <tbody>
          {bilanMembres(tontine).map((ligne) => (
            <tr key={ligne.id} className="border-t border-ligne">
              <th scope="row" className="px-4 py-2.5 text-left font-normal">
                {ligne.nom}
                {ligne.parti && <span className="text-crayon"> (parti)</span>}
              </th>
              <td className="px-2 py-2.5 text-right whitespace-nowrap">{montant(ligne.verse)}</td>
              <td className="px-4 py-2.5 text-right whitespace-nowrap">{ligne.recu ? montant(ligne.recu) : '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
