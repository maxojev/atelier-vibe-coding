// Le tour en cours : qui a cotisé, en espèces ou par Mobile Money. L'appli note, elle n'encaisse rien.
import { tourEnCours, payer, annulerPaiement, peutRemettre, remettre, caisseDuTour, retardataires, membresActifs } from '../calcul.js'
import { formatFCFA } from '../argent.js'
import { lienWhatsApp, lienPartage } from '../whatsapp.js'
import { messageRappel, messageRecap } from '../messages.js'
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
  const enRetard = retardataires(tontine, tour.numero, versCle(new Date()))
  const precedent = tontine.tours.find((t) => t.numero === tour.numero - 1)

  return (
    <section>
      <p className="text-sm text-crayon first-letter:uppercase">
        Tour {tour.numero} sur {tontine.tours.length} · {formatJour(tour.date)}
      </p>
      <h1 className="mt-1 text-3xl font-semibold">La caisse revient à {beneficiaire?.nom}</h1>

      <div className="feuille mt-6 p-5">
        <Caisse tontine={tontine} numero={tour.numero} />
        <a href={lienPartage(messageRecap(tontine, tour))} target="_blank" rel="noreferrer" className="bouton-trait mt-5 flex items-center justify-center text-center text-sm">
          Partager le point du tour dans le groupe WhatsApp
        </a>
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

      {enRetard.length > 0 && (
        <div className="feuille mt-8 p-5">
          <h2 className="text-xl font-semibold">Cotisations en retard</h2>
          <p className="mt-1 text-sm text-crayon">
            Le tour était {formatJour(tour.date)}. Un rappel part en message privé, jamais dans le groupe.
          </p>
          <ul className="mt-3">
            {enRetard.map((membre) => (
              <li key={membre.id} className="flex items-center justify-between gap-3 border-t border-ligne py-2">
                <span className="min-w-0 break-words">{membre.nom}</span>
                <a
                  href={lienWhatsApp(membre.telephone, messageRappel(tontine, tour, membre))}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Envoyer un rappel WhatsApp à ${membre.nom}`}
                  className="petit-bouton shrink-0"
                >
                  Rappel WhatsApp
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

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

      {precedent && (
        <a href={lienPartage(messageRecap(tontine, precedent))} target="_blank" rel="noreferrer" className="mt-4 flex min-h-11 items-center justify-center text-center text-sm text-crayon underline">
          Partager le récapitulatif du tour {precedent.numero} (caisse remise)
        </a>
      )}
    </section>
  )
}
