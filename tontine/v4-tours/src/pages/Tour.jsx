// Le tour en cours : qui a cotisé, en espèces ou par Mobile Money. L'appli note, elle n'encaisse rien.
import { tourEnCours, payer, annulerPaiement, peutRemettre, remettre, caisseDuTour, membresActifs } from '../calcul.js'
import { formatFCFA } from '../argent.js'
import { formatJour, versCle } from '../dates.js'
import Caisse from '../composants/Caisse.jsx'

const MODES = [
  { id: 'especes', court: 'Espèces', long: 'en espèces' },
  { id: 'momo', court: 'MoMo', long: 'par Mobile Money' },
]

export default function Tour({ tontine, enregistrer }) {
  const tour = tourEnCours(tontine)
  if (tontine.tours.length === 0) {
    return (
      <section>
        <h1 className="text-3xl font-semibold">Pas encore de tour</h1>
        <p className="mt-2 text-crayon">Ajoutez les membres du groupe dans l'onglet Membres : un tour sera créé pour chacun.</p>
      </section>
    )
  }
  if (!tour) {
    return (
      <section>
        <h1 className="text-3xl font-semibold">Cycle terminé</h1>
        <p className="mt-2 text-crayon">Chaque membre a reçu la caisse. Le bilan est dans l'onglet Ordre ; un nouveau cycle se lance depuis les Réglages.</p>
      </section>
    )
  }

  const membres = membresActifs(tontine)
  const beneficiaire = tontine.membres.find((m) => m.id === tour.beneficiaireId)
  const noter = (membreId, mode) => enregistrer(payer(tontine, tour.numero, membreId, mode, versCle(new Date())))
  const { possible, manque } = peutRemettre(tontine, tour.numero)
  const remettreCaisse = () => {
    const montant = caisseDuTour(tontine, tour.numero)
    if (window.confirm(`Confirmer : ${beneficiaire?.nom} a reçu ${formatFCFA(montant)} ?`)) {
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
        {membres.map((membre, i) => {
          const paiement = tour.paiements[membre.id]
          return (
            <li key={membre.id} className="ligne-carnet">
              <span className="chiffre absolute bottom-2.5 left-0 w-10 text-right text-sm text-crayon">{i + 1}.</span>
              <span className="min-w-0 flex-1 pb-1 font-medium break-words">{membre.nom}</span>
              {paiement ? (
                <button
                  onClick={() => effacer(membre)}
                  aria-label={`Effacer la cotisation de ${membre.nom} (payée ${paiement.mode === 'momo' ? 'par Mobile Money' : 'en espèces'})`}
                  className="-my-1 inline-flex min-h-11 shrink-0 items-center px-1"
                >
                  <span className="tampon">Payé · {paiement.mode === 'momo' ? 'MoMo' : 'espèces'}</span>
                </button>
              ) : (
                <span className="flex shrink-0 gap-2">
                  {MODES.map((mode) => (
                    <button key={mode.id} onClick={() => noter(membre.id, mode.id)} aria-label={`Noter la cotisation de ${membre.nom} ${mode.long}`} className="petit-bouton">
                      {mode.court}
                    </button>
                  ))}
                </span>
              )}
            </li>
          )
        })}
      </ol>
      <p className="mt-3 text-xs text-crayon">Touchez « Espèces » ou « MoMo » quand un membre a cotisé ; touchez le tampon pour corriger une erreur.</p>


      <div className="feuille mt-8 p-5" role="status">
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
