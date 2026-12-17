// L'agenda du salon : les rendez-vous d'un jour, à confirmer ou annuler.
import { useState } from 'react'
import { services, salon } from '../donnees.js'
import { lienWhatsApp } from '../whatsapp.js'
import { messageRappel } from '../messages.js'
import { formatFCFA } from '../argent.js'
import { joursOuverts, formatJour } from '../creneaux.js'
import { rendezVousDuJour, changerStatut, resumeDuJour } from '../rendezvous.js'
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

      <select value={date} onChange={(e) => setDate(e.target.value)} className="mt-4 w-full border-2 border-encre px-3 py-2">
        {jours.map((jour) => (
          <option key={jour} value={jour}>
            {formatJour(jour)}
          </option>
        ))}
      </select>

      <dl className="mt-4 grid grid-cols-3 border-2 border-encre text-center">
        <div className="p-2">
          <dt className="text-xs text-discret">Rendez-vous</dt>
          <dd className="font-bold">{resume.nombre}</dd>
        </div>
        <div className="border-x-2 border-encre p-2">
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
            <li key={rdv.id} className={`border-2 border-encre p-4 ${annule ? 'opacity-50' : ''}`}>
              <div className="flex justify-between font-semibold">
                <span>{rdv.heure.replace(':', 'h')}</span>
                <span className="text-sm uppercase">{rdv.statut}</span>
              </div>
              <p className="mt-1">{service?.nom} · {formatFCFA(rdv.prix)}</p>
              <p className="text-sm text-discret">
                {rdv.nom} · <a href={`tel:${rdv.telephone.replace(/\s/g, '')}`} className="underline">{rdv.telephone}</a>
              </p>
              <p className="mt-1 text-sm">
                {rdv.paiement
                  ? `Acompte ${formatFCFA(rdv.paiement.montant)} (${rdv.paiement.operateur}), reste ${formatFCFA(rdv.prix - rdv.paiement.montant)}`
                  : `À payer au salon : ${formatFCFA(rdv.prix)}`}
              </p>
              {!annule && (
                <a
                  href={lienWhatsApp(rdv.telephone, messageRappel(rdv, service?.nom, salon.nom))}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-block text-sm font-semibold underline"
                >
                  Envoyer un rappel WhatsApp
                </a>
              )}
              {rdv.statut === 'en attente' && (
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button onClick={() => changer(rdv.id, 'confirmé')} className="border-2 border-encre bg-encre py-2 font-semibold text-white">
                    Confirmer
                  </button>
                  <button onClick={() => changer(rdv.id, 'annulé')} className="border-2 border-encre py-2 font-semibold">
                    Annuler
                  </button>
                </div>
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
