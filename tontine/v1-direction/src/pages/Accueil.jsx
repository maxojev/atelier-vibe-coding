import { tontineExemple, MENTION } from '../donnees.js'
import { formatFCFA } from '../argent.js'
import { formatJour } from '../dates.js'

export default function Accueil({ allerA }) {
  const { nom, montant, rythme, debut, membres } = tontineExemple
  return (
    <section>
      <p className="text-sm text-crayon">Tontine tournante · {membres.length} membres</p>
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
          <span className="chiffre font-semibold">{formatFCFA(montant * membres.length)}</span>
        </div>
        <div className="ligne-carnet justify-between">
          <span>Premier tour</span>
          <span className="font-semibold first-letter:uppercase">{formatJour(debut)}</span>
        </div>
      </div>

      <button onClick={() => allerA('membres')} className="bouton-trait mt-6 w-full md:w-auto">
        Voir les membres
      </button>

      <p className="mt-10 border-l-2 border-marge pl-3 text-xs text-crayon italic">{MENTION}</p>
    </section>
  )
}
