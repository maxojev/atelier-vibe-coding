import { useState } from 'react'
import { services, salon } from '../donnees.js'
import { lienWhatsApp } from '../whatsapp.js'
import { messageAuSalon } from '../messages.js'
import Paiement from '../composants/Paiement.jsx'
import { formatFCFA } from '../argent.js'
import { formatDuree } from '../temps.js'
import { joursOuverts, creneauxLibres, formatJour } from '../creneaux.js'
import { verifierCoordonnees, creerRendezVous } from '../rendezvous.js'
import { lireRendezVous, ecrireRendezVous, lireMonTelephone, ecrireMonTelephone } from '../stockage.js'
import MesRendezVous from '../composants/MesRendezVous.jsx'

const choix = (actif) =>
  `border-2 border-encre px-3 py-2 ${actif ? 'bg-encre text-white' : ''}`

export default function RendezVous() {
  const [serviceId, setServiceId] = useState(null)
  const [date, setDate] = useState(null)
  const [heure, setHeure] = useState(null)
  const [nom, setNom] = useState('')
  const [telephone, setTelephone] = useState(() => lireMonTelephone() ?? '')
  const [erreur, setErreur] = useState(null)
  const [confirme, setConfirme] = useState(null)

  const service = services.find((s) => s.id === serviceId)
  const libres = service && date ? creneauxLibres(date, service.duree, lireRendezVous()) : []

  function confirmer() {
    const probleme = verifierCoordonnees(nom, telephone)
    if (probleme) return setErreur(probleme)

    const rdv = creerRendezVous({ service, date, heure, nom, telephone })
    ecrireRendezVous([...lireRendezVous(), rdv])
    ecrireMonTelephone(rdv.telephone)
    setConfirme(rdv)
  }

  function recommencer() {
    setServiceId(null)
    setDate(null)
    setHeure(null)
    setErreur(null)
    setConfirme(null)
  }

  if (confirme) {
    return (
      <section>
        <h1 className="text-2xl font-bold">Rendez-vous enregistré</h1>
        <div className="mt-5 border-2 border-encre p-4">
          <p className="font-semibold">{service.nom}</p>
          <p>
            Le {formatJour(confirme.date)} à {confirme.heure.replace(':', 'h')}
          </p>
          <p className="text-discret">
            {formatDuree(confirme.duree)} · {formatFCFA(confirme.prix)}
          </p>
          <p className="mt-3 text-sm">Au nom de {confirme.nom}, {confirme.telephone}</p>
        </div>
        <Paiement rdv={confirme} onPaye={(paiement) => setConfirme({ ...confirme, paiement })} />
        <a
          href={lienWhatsApp(salon.telephone, messageAuSalon(confirme, service.nom))}
          target="_blank"
          rel="noreferrer"
          className="mt-5 block w-full border-2 border-encre py-3 text-center font-semibold"
        >
          Prévenir le salon sur WhatsApp
        </a>
        <button onClick={recommencer} className="mt-5 w-full border-2 border-encre py-3 font-semibold">
          Prendre un autre rendez-vous
        </button>
      </section>
    )
  }

  return (
    <section className="flex flex-col gap-7">
      <h1 className="text-2xl font-bold">Prendre rendez-vous</h1>

      <MesRendezVous />

      <div>
        <h2 className="mb-2 font-semibold">1. Le service</h2>
        <div className="flex flex-col gap-2">
          {services.map((s) => (
            <button
              key={s.id}
              onClick={() => { setServiceId(s.id); setHeure(null) }}
              className={`${choix(s.id === serviceId)} flex justify-between text-left`}
            >
              <span>{s.nom}</span>
              <span>{formatFCFA(s.prix)}</span>
            </button>
          ))}
        </div>
      </div>

      {service && (
        <div>
          <h2 className="mb-2 font-semibold">2. Le jour</h2>
          <div className="grid grid-cols-3 gap-2 text-sm">
            {joursOuverts().map((jour) => (
              <button key={jour} onClick={() => { setDate(jour); setHeure(null) }} className={choix(jour === date)}>
                {formatJour(jour)}
              </button>
            ))}
          </div>
        </div>
      )}

      {service && date && (
        <div>
          <h2 className="mb-2 font-semibold">3. L'heure</h2>
          {libres.length === 0 && <p className="text-discret">Plus de créneau libre ce jour-là. Choisissez un autre jour.</p>}
          <div className="grid grid-cols-4 gap-2">
            {libres.map((h) => (
              <button key={h} onClick={() => setHeure(h)} className={choix(h === heure)}>
                {h.replace(':', 'h')}
              </button>
            ))}
          </div>
        </div>
      )}

      {service && date && heure && (
        <div>
          <h2 className="mb-2 font-semibold">4. Vos coordonnées</h2>
          <label className="block text-sm">
            Nom
            <input value={nom} onChange={(e) => setNom(e.target.value)} className="mt-1 w-full border-2 border-encre px-3 py-2" />
          </label>
          <label className="mt-3 block text-sm">
            Téléphone
            <input
              value={telephone}
              onChange={(e) => setTelephone(e.target.value)}
              inputMode="tel"
              placeholder="01 97 00 00 00"
              className="mt-1 w-full border-2 border-encre px-3 py-2"
            />
          </label>
          {erreur && <p className="mt-3 font-semibold">{erreur}</p>}
          <button onClick={confirmer} className="mt-5 w-full border-2 border-encre bg-encre py-3 font-semibold text-white">
            Confirmer le rendez-vous
          </button>
        </div>
      )}
    </section>
  )
}
