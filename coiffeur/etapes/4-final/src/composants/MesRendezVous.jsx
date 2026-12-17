// Les prochains rendez-vous du client sur ce téléphone, avec la possibilité d'annuler.
import { useState } from 'react'
import { services } from '../donnees.js'
import { formatJour, versCle } from '../creneaux.js'
import { mesRendezVous, changerStatut } from '../rendezvous.js'
import { lireRendezVous, ecrireRendezVous, lireMonTelephone } from '../stockage.js'

export default function MesRendezVous() {
  const [tous, setTous] = useState(lireRendezVous)
  const monTelephone = lireMonTelephone()
  if (!monTelephone) return null

  const miens = mesRendezVous(tous, monTelephone, versCle(new Date()))
  if (miens.length === 0) return null

  function annuler(id) {
    if (!window.confirm('Annuler ce rendez-vous ?')) return
    const nouvelle = changerStatut(tous, id, 'annulé')
    setTous(nouvelle)
    ecrireRendezVous(nouvelle)
  }

  return (
    <div>
      <h2 className="mb-2 font-semibold">Mes prochains rendez-vous</h2>
      <ul className="flex flex-col gap-2">
        {miens.map((rdv) => (
          <li key={rdv.id} className="flex items-center justify-between gap-3 border-2 border-encre px-3 py-2">
            <div>
              <p className="font-semibold">{services.find((s) => s.id === rdv.serviceId)?.nom}</p>
              <p className="text-sm">
                {formatJour(rdv.date)} à {rdv.heure.replace(':', 'h')} · {rdv.statut}
              </p>
            </div>
            <button onClick={() => annuler(rdv.id)} className="text-sm underline">
              Annuler
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
