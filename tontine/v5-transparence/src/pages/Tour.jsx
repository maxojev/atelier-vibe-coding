// Le tour en cours : qui a cotisé, en espèces ou par Mobile Money. L'appli note, elle n'encaisse rien.
import { tourEnCours, payer, annulerPaiement, peutRemettre, remettre, attenduParTour, retardataires } from '../calcul.js'
import { formatFCFA } from '../argent.js'
import { lienWhatsApp, lienPartage } from '../whatsapp.js'
import { messageRappel, messageRecap } from '../messages.js'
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
  const enRetard = retardataires(tontine, tour.numero, versCle(new Date()))
  const precedent = tontine.tours.find((t) => t.numero === tour.numero - 1)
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
        <a href={lienPartage(messageRecap(tontine, tour))} target="_blank" rel="noreferrer" className="bouton-trait mt-5 block text-center text-sm">
          Partager le point du tour dans le groupe WhatsApp
        </a>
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

      {enRetard.length > 0 && (
        <div className="feuille mt-8 p-5">
          <h2 className="text-xl font-semibold">Cotisations en retard</h2>
          <p className="mt-1 text-sm text-crayon">
            Le tour était {formatJour(tour.date)}. Un rappel part en message privé, jamais dans le groupe.
          </p>
          <ul className="mt-3">
            {enRetard.map((membre) => (
              <li key={membre.id} className="flex items-center justify-between gap-3 border-t border-ligne py-3">
                <span className="min-w-0 truncate">{membre.nom}</span>
                <a
                  href={lienWhatsApp(membre.telephone, messageRappel(tontine, tour, membre))}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 rounded-md border border-encre/25 px-3 py-1.5 text-sm font-medium"
                >
                  Rappel WhatsApp
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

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

      {precedent && (
        <a href={lienPartage(messageRecap(tontine, precedent))} target="_blank" rel="noreferrer" className="mt-6 block text-center text-sm text-crayon underline">
          Partager le récapitulatif du tour {precedent.numero} (caisse remise)
        </a>
      )}
    </section>
  )
}
