import { MENTION } from '../donnees.js'
import { formatFCFA } from '../argent.js'
import { formatJour } from '../dates.js'
import { tourEnCours, membresActifs, attenduParTour } from '../calcul.js'
import Caisse from '../composants/Caisse.jsx'

export default function Accueil({ tontine, allerA }) {
  const { nom, montant, rythme, membres } = tontine
  const tour = tourEnCours(tontine)
  const beneficiaire = tour && membres.find((m) => m.id === tour.beneficiaireId)
  return (
    <section>
      <p className="text-sm text-crayon">Tontine tournante · {membresActifs(tontine).length} membres</p>
      <h1 className="mt-1 text-3xl leading-tight font-semibold md:text-4xl">{nom}</h1>

      <div className="page-carnet mt-6">
        <div className="ligne-carnet justify-between">
          <span>Cotisation</span>
          <span className="chiffre font-semibold">
            {formatFCFA(montant)} / {rythme}
          </span>
        </div>
        <div className="ligne-carnet justify-between">
          <span>Caisse par tour</span>
          <span className="chiffre font-semibold">{formatFCFA(attenduParTour(tontine))}</span>
        </div>
        <div className="ligne-carnet justify-between">
          <span>Tours</span>
          <span className="chiffre font-semibold">{tour ? `${tour.numero} sur ${tontine.tours.length}` : tontine.tours.length ? 'cycle terminé' : 'aucun membre'}</span>
        </div>
      </div>

      {tour && (
        <button onClick={() => allerA('tour')} className="feuille mt-6 block w-full p-5 text-left">
          <span className="block text-sm text-crayon first-letter:uppercase">
            Tour {tour.numero} · {formatJour(tour.date)} · pour {beneficiaire?.nom}
          </span>
          <span className="mt-3 block">
            <Caisse tontine={tontine} numero={tour.numero} />
          </span>
          <span className="mt-4 block text-sm font-semibold underline">Noter les cotisations</span>
        </button>
      )}

      <p className="mt-10 border-l-2 border-marge pl-3 text-xs text-crayon italic">{MENTION}</p>
    </section>
  )
}
