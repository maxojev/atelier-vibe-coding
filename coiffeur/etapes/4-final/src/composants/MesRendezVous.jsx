// Les prochains rendez-vous du client sur ce téléphone : payer l'acompte une fois validé, ou annuler.
import { useState } from 'react'
import { services } from '../donnees.js'
import { formatFCFA } from '../argent.js'
import { formatJour, versCle } from '../creneaux.js'
import { mesRendezVous, changerStatut, modifierRendezVous, libelleStatut } from '../rendezvous.js'
import { lireRendezVous, ecrireRendezVous, lireMonTelephone } from '../stockage.js'
import Paiement from './Paiement.jsx'

export default function MesRendezVous() {
  const [tous, setTous] = useState(lireRendezVous)
  const monTelephone = lireMonTelephone()
  if (!monTelephone) return null

  const miens = mesRendezVous(tous, monTelephone, versCle(new Date()))
  if (miens.length === 0) return null

  function enregistrer(nouvelle) {
    setTous(nouvelle)
    ecrireRendezVous(nouvelle)
  }

  function annuler(id) {
    if (!window.confirm('Annuler ce rendez-vous ?')) return
    enregistrer(changerStatut(lireRendezVous(), id, 'annulé'))
  }

  return (
    <div>
      <h2 className="mb-3 text-lg font-semibold">Mes prochains rendez-vous</h2>
      <ul className="flex flex-col gap-3">
        {miens.map((rdv) => (
          <li key={rdv.id} className="carte p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold">{services.find((s) => s.id === rdv.serviceId)?.nom}</p>
                <p className="text-sm">
                  {formatJour(rdv.date)} à {rdv.heure.replace(':', 'h')}
                </p>
              </div>
              <span className="statut inline-block whitespace-nowrap">{libelleStatut(rdv.statut)}</span>
            </div>

            {rdv.statut === 'validé' && (
              <Paiement
                rdv={rdv}
                onPaye={(paiement) => enregistrer(modifierRendezVous(lireRendezVous(), rdv.id, { paiement, statut: 'réservé' }))}
              />
            )}

            {rdv.paiement && (
              <p className="mt-2 text-sm text-discret">
                Acompte payé : {formatFCFA(rdv.paiement.montant)} ({rdv.paiement.operateur}). Reste au salon :{' '}
                {formatFCFA(rdv.prix - rdv.paiement.montant)}
              </p>
            )}

            <button onClick={() => annuler(rdv.id)} className="mt-1 inline-flex min-h-11 items-center text-sm text-discret underline">
              Annuler ce rendez-vous
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
