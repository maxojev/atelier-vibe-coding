// Le tour en cours : qui a cotisé, en espèces ou par Mobile Money. L'appli note, elle n'encaisse rien.
import { tourEnCours, payer, annulerPaiement, peutRemettre, remettre, attenduParTour } from '../calcul.js'
import { formatFCFA } from '../argent.js'
import { formatJour, versCle } from '../dates.js'
import Caisse from '../composants/Caisse.jsx'

const MODES = { especes: 'Espèces', momo: 'Mobile Money' }

export default function Tour({ tontine, enregistrer }) {
  const tour = tourEnCours(tontine)
  if (!tour) return <p className="text-crayon">Le cycle est terminé : chaque membre a reçu la caisse.</p>

  const beneficiaire = tontine.membres.find((m) => m.id === tour.beneficiaireId)
  const noter = (membreId, mode) => enregistrer(payer(tontine, tour.numero, membreId, mode, versCle(new Date())))
  const { possible, manque } = peutRemettre(tontine, tour.numero)
  const remettreCaisse = () => {
    if (window.confirm(`Confirmer : ${beneficiaire?.nom} a reçu ${formatFCFA(attenduParTour(tontine))} ?`)) {
      enregistrer(remettre(tontine, tour.numero, versCle(new Date())))
    }
  }
  const effacer = (membre) => {
    if (window.confirm(`Effacer la cotisation de ${membre.nom} pour ce tour ?`)) enregistrer(annulerPaiement(tontine, tour.numero, membre.id))
  }

  return (
    <section>
      <p className="text-sm text-crayon first-letter:uppercase">
        Tour {tour.numero} sur {tontine.tours.length} · {formatJour(tour.date)}
      </p>
      <h1 className="mt-1 text-3xl font-semibold">La caisse revient à {beneficiaire?.nom}</h1>

      <div className="feuille mt-6 p-5">
        <Caisse tontine={tontine} numero={tour.numero} />
      </div>

      <ol className="page-carnet mt-6">
        {tontine.membres.map((membre, i) => {
          const paiement = tour.paiements[membre.id]
          return (
            <li key={membre.id} className="ligne-carnet">
              <span className="chiffre absolute bottom-2.5 left-0 w-10 text-right text-sm text-crayon">{i + 1}.</span>
              <span className="min-w-0 flex-1 truncate font-medium">{membre.nom}</span>
              {paiement ? (
                <button onClick={() => effacer(membre)} title="Effacer cette cotisation" className="tampon">
                  Payé · {paiement.mode === 'momo' ? 'MoMo' : 'espèces'}
                </button>
              ) : (
                <span className="flex shrink-0 gap-1.5">
                  {Object.entries(MODES).map(([mode, libelle]) => (
                    <button key={mode} onClick={() => noter(membre.id, mode)} className="rounded-md border border-encre/25 px-2.5 py-1 text-xs font-medium">
                      {mode === 'momo' ? 'MoMo' : libelle}
                    </button>
                  ))}
                </span>
              )}
            </li>
          )
        })}
      </ol>
      <p className="mt-3 text-xs text-crayon">Touchez « Espèces » ou « MoMo » quand un membre a cotisé ; touchez le tampon pour corriger une erreur.</p>

      <div className="feuille mt-8 p-5">
        {possible ? (
          <>
            <p className="text-sm">Tout le monde a cotisé. Une fois la caisse remise, notez-le ici : on passe au tour suivant.</p>
            <button onClick={remettreCaisse} className="bouton-encre mt-4 w-full">
              Caisse remise à {beneficiaire?.nom}
            </button>
          </>
        ) : (
          <p className="text-sm text-crayon">
            Il manque <span className="chiffre font-semibold text-encre">{formatFCFA(manque)}</span> avant de pouvoir remettre la caisse à {beneficiaire?.nom}.
          </p>
        )}
      </div>
    </section>
  )
}
