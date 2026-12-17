// L'agenda du salon : les rendez-vous d'un jour, à confirmer ou annuler.
import { useState } from 'react'
import { services, salon } from '../donnees.js'
import { lienWhatsApp } from '../whatsapp.js'
import { messageRappel, messageDemandeAcompte } from '../messages.js'
import { montantAcompte } from '../paiement.js'
import { formatFCFA } from '../argent.js'
import { joursOuverts, formatJour } from '../creneaux.js'
import { rendezVousDuJour, changerStatut, resumeDuJour, libelleStatut } from '../rendezvous.js'
import { lireRendezVous, ecrireRendezVous, reinitialiser } from '../stockage.js'

export default function Agenda() {
  const jours = joursOuverts()
  const [date, setDate] = useState(jours[0])
  const [rendezVous, setRendezVous] = useState(lireRendezVous)

  function changer(id, statut) {
    const nouvelle = changerStatut(rendezVous, id, statut)
    setRendezVous(nouvelle)
    ecrireRendezVous(nouvelle)
  }

  function remettreExemples() {
    if (!window.confirm("Effacer tous les rendez-vous et remettre les exemples ?")) return
    reinitialiser()
    setRendezVous(lireRendezVous())
  }

  const duJour = rendezVousDuJour(rendezVous, date)
  const resume = resumeDuJour(duJour)

  return (
    <section>
      <h1 className="text-2xl font-bold">Agenda du salon</h1>

      <select value={date} onChange={(e) => setDate(e.target.value)} className="mt-4 w-full champ">
        {jours.map((jour) => (
          <option key={jour} value={jour}>
            {formatJour(jour)}
          </option>
        ))}
      </select>

      <dl className="mt-4 grid grid-cols-3 carte text-center">
        <div className="p-2">
          <dt className="text-xs text-discret">Rendez-vous</dt>
          <dd className="font-bold">{resume.nombre}</dd>
        </div>
        <div className="border-x border-trait p-2">
          <dt className="text-xs text-discret">Attendu</dt>
          <dd className="font-bold">{formatFCFA(resume.total)}</dd>
        </div>
        <div className="p-2">
          <dt className="text-xs text-discret">Acomptes</dt>
          <dd className="font-bold">{formatFCFA(resume.acomptes)}</dd>
        </div>
      </dl>

      {duJour.length === 0 && <p className="mt-5 text-discret">Aucun rendez-vous ce jour-là.</p>}

      <ul className="mt-5 flex flex-col gap-3">
        {duJour.map((rdv) => {
          const service = services.find((s) => s.id === rdv.serviceId)
          const annule = rdv.statut === 'annulé'
          return (
            <li key={rdv.id} className={`carte p-4 ${annule ? 'opacity-50' : ''}`}>
              <div className="flex justify-between font-semibold">
                <span>{rdv.heure.replace(':', 'h')}</span>
                <span className="statut">{libelleStatut(rdv.statut)}</span>
              </div>
              <p className="mt-1">{service?.nom} · {formatFCFA(rdv.prix)}</p>
              <p className="text-sm text-discret">
                {rdv.nom} · <a href={`tel:${rdv.telephone.replace(/\s/g, '')}`} className="underline">{rdv.telephone}</a>
              </p>
              {rdv.paiement && (
                <p className="mt-1 text-sm">
                  Acompte {formatFCFA(rdv.paiement.montant)} ({rdv.paiement.operateur}), reste{' '}
                  {formatFCFA(rdv.prix - rdv.paiement.montant)}
                </p>
              )}

              {rdv.statut === 'en attente' && (
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button onClick={() => changer(rdv.id, 'validé')} className="bouton-principal py-2">
                    Valider
                  </button>
                  <button onClick={() => changer(rdv.id, 'annulé')} className="bouton py-2">
                    Refuser
                  </button>
                </div>
              )}
              {rdv.statut === 'validé' && (
                <a
                  href={lienWhatsApp(rdv.telephone, messageDemandeAcompte(rdv, service?.nom, salon.nom, montantAcompte(rdv.prix)))}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 block bouton py-2 text-center"
                >
                  Demander l'acompte sur WhatsApp
                </a>
              )}
              {rdv.statut === 'réservé' && (
                <a
                  href={lienWhatsApp(rdv.telephone, messageRappel(rdv, service?.nom, salon.nom))}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-block text-sm font-semibold underline"
                >
                  Envoyer un rappel WhatsApp
                </a>
              )}
            </li>
          )
        })}
      </ul>

      <button onClick={remettreExemples} className="mt-10 w-full py-3 text-sm text-discret underline">
        Remettre les données d'exemple
      </button>
    </section>
  )
}
