// L'agenda du salon : les rendez-vous d'un jour, à valider ou refuser.
import { useState } from 'react'
import { services, salon, exemplesFermetures } from '../donnees.js'
import { lienWhatsApp } from '../whatsapp.js'
import { messageRappel, messageDemandeAcompte } from '../messages.js'
import { montantAcompte } from '../paiement.js'
import { formatFCFA } from '../argent.js'
import { joursOuverts, partiesJour } from '../creneaux.js'
import { rendezVousDuJour, changerStatut, resumeDuJour, libelleStatut } from '../rendezvous.js'
import ReglageWhatsApp from '../composants/ReglageWhatsApp.jsx'
import { lireRendezVous, ecrireRendezVous, reinitialiser } from '../stockage.js'

export default function Agenda() {
  const jours = joursOuverts(new Date(), 6)
  const fermetures = exemplesFermetures()
  const [date, setDate] = useState(jours[0])
  const [rendezVous, setRendezVous] = useState(lireRendezVous)

  function changer(id, statut) {
    const nouvelle = changerStatut(rendezVous, id, statut)
    setRendezVous(nouvelle)
    ecrireRendezVous(nouvelle)
  }

  function remettreExemples() {
    if (!window.confirm('Effacer tous les rendez-vous et remettre les exemples ?')) return
    reinitialiser()
    setRendezVous(lireRendezVous())
  }

  const fermeture = fermetures.find((f) => f.date === date)
  const duJour = rendezVousDuJour(rendezVous, date)
  const resume = resumeDuJour(duJour)

  return (
    <section>
      <h1 className="text-3xl font-bold">Agenda du salon</h1>

      <div className="-mx-5 mt-6 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-6 md:px-0">
        {jours.map((j) => {
          const { jour, numero, mois } = partiesJour(j)
          const nombre = rendezVousDuJour(rendezVous, j).filter((r) => r.statut !== 'annulé').length
          const ferme = fermetures.some((f) => f.date === j)
          return (
            <button
              key={j}
              onClick={() => setDate(j)}
              aria-pressed={j === date}
              className={`choix flex w-[4.5rem] shrink-0 flex-col items-center py-3 md:w-auto ${j === date ? 'choix-actif' : ''}`}
            >
              <span className="text-xs">{jour}</span>
              <span className="text-xl font-semibold">{numero}</span>
              <span className="text-xs">{mois}</span>
              <span className="mt-1 text-[11px]">{ferme ? 'Fermé' : `${nombre} rdv`}</span>
            </button>
          )
        })}
      </div>

      <dl className="carte mt-6 grid grid-cols-3 divide-x divide-trait text-center">
        <div className="px-2 py-4">
          <dt className="text-xs text-discret">Rendez-vous</dt>
          <dd className="mt-1 font-semibold md:text-lg">{resume.nombre}</dd>
        </div>
        <div className="px-2 py-4">
          <dt className="text-xs text-discret">Attendu</dt>
          <dd className="mt-1 font-semibold whitespace-nowrap md:text-lg">{formatFCFA(resume.total)}</dd>
        </div>
        <div className="px-2 py-4">
          <dt className="text-xs text-discret">Acomptes</dt>
          <dd className="mt-1 font-semibold whitespace-nowrap md:text-lg">{formatFCFA(resume.acomptes)}</dd>
        </div>
      </dl>

      {fermeture && <p className="carte mt-6 p-5 text-discret">{fermeture.motif}</p>}
      {!fermeture && duJour.length === 0 && <p className="mt-8 text-center text-discret">Aucun rendez-vous ce jour-là.</p>}

      <ul className="mt-6 grid gap-3 md:grid-cols-2">
        {duJour.map((rdv) => {
          const service = services.find((s) => s.id === rdv.serviceId)
          const annule = rdv.statut === 'annulé'
          return (
            <li key={rdv.id} className={`carte p-5 ${annule ? 'indisponible' : ''}`}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-lg font-semibold">{rdv.heure.replace(':', 'h')}</p>
                  <p className="mt-0.5">{service?.nom}</p>
                </div>
                <span className="statut inline-block whitespace-nowrap">{libelleStatut(rdv.statut)}</span>
              </div>
              <p className="mt-3 text-sm text-discret">
                {rdv.nom} ·{' '}
                <a href={`tel:${rdv.telephone.replace(/\s/g, '')}`} className="underline">
                  {rdv.telephone}
                </a>
              </p>
              <p className="mt-1 text-sm text-discret">
                {formatFCFA(rdv.prix)}
                {rdv.paiement && ` · acompte ${formatFCFA(rdv.paiement.montant)} reçu (${rdv.paiement.operateur})`}
              </p>

              {rdv.statut === 'en attente' && (
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button onClick={() => changer(rdv.id, 'validé')} className="bouton-principal py-2.5 text-sm">
                    Valider
                  </button>
                  <button onClick={() => changer(rdv.id, 'annulé')} className="bouton py-2.5 text-sm">
                    Refuser
                  </button>
                </div>
              )}
              {rdv.statut === 'validé' && (
                <a
                  href={lienWhatsApp(rdv.telephone, messageDemandeAcompte(rdv, service?.nom, salon.nom, montantAcompte(rdv.prix)))}
                  target="_blank"
                  rel="noreferrer"
                  className="bouton mt-4 block py-2.5 text-center text-sm"
                >
                  Demander l'acompte sur WhatsApp
                </a>
              )}
              {rdv.statut === 'réservé' && (
                <a
                  href={lienWhatsApp(rdv.telephone, messageRappel(rdv, service?.nom, salon.nom))}
                  target="_blank"
                  rel="noreferrer"
                  className="bouton mt-4 block py-2.5 text-center text-sm"
                >
                  Envoyer un rappel WhatsApp
                </a>
              )}
            </li>
          )
        })}
      </ul>

      <ReglageWhatsApp />

      <button onClick={remettreExemples} className="mt-12 w-full py-3 text-sm text-discret underline">
        Remettre les données d'exemple
      </button>
    </section>
  )
}
