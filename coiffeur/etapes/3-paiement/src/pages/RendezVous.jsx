// Prise de rendez-vous en 3 écrans : le service, le jour et l'heure, les coordonnées.
import { useEffect, useState } from 'react'
import { services, exemplesFermetures } from '../donnees.js'
import { formatFCFA } from '../argent.js'
import { formatDuree } from '../temps.js'
import { joursOuverts, formatJour, premierCreneauLibre, etatDuJour } from '../creneaux.js'
import { verifierCoordonnees, creerRendezVous } from '../rendezvous.js'
import { lireRendezVous, ecrireRendezVous, lireMonTelephone, ecrireMonTelephone, lireNumeroSalon } from '../stockage.js'
import { lienWhatsApp } from '../whatsapp.js'
import { messageAuSalon } from '../messages.js'
import ChoixCreneau from '../composants/ChoixCreneau.jsx'
import ChampTelephone from '../composants/ChampTelephone.jsx'
import { NOTE_ORDINATEUR } from '../composants/ReglageWhatsApp.jsx'
import MesRendezVous from '../composants/MesRendezVous.jsx'

const TITRES = { 1: 'Choisissez un service', 2: 'Choisissez un créneau', 3: 'Vos coordonnées' }

// L'étape est aussi notée dans l'adresse (#rendez-vous/2) : le bouton « retour » du téléphone revient à l'étape précédente.
const etapeDeLAdresse = () => Number(window.location.hash.split('/')[1]) || 1

export default function RendezVous() {
  const [etapeDemandee, setEtapeDemandee] = useState(etapeDeLAdresse)
  const [serviceId, setServiceId] = useState(null)
  const [date, setDate] = useState(null)
  const [heure, setHeure] = useState(null)
  const [nom, setNom] = useState('')
  const [telephone, setTelephone] = useState(() => lireMonTelephone() ?? '')
  const [erreur, setErreur] = useState(null)
  const [confirme, setConfirme] = useState(null)

  const service = services.find((s) => s.id === serviceId)
  // Sans service choisi (retour arrière, rechargement), on revient au choix du service.
  const etape = service ? etapeDemandee : 1

  useEffect(() => {
    const surRetour = () => setEtapeDemandee(etapeDeLAdresse())
    window.addEventListener('popstate', surRetour)
    return () => window.removeEventListener('popstate', surRetour)
  }, [])

  // Nouvelle étape : en haut de la page, et le titre reçoit le focus (annoncé par les lecteurs d'écran).
  useEffect(() => {
    window.scrollTo(0, 0)
    const titre = document.querySelector('main h1')
    titre?.setAttribute('tabindex', '-1')
    titre?.focus({ preventScroll: true })
  }, [etape, confirme])

  function setEtape(n) {
    window.history.pushState(null, '', `#rendez-vous/${n}`)
    setEtapeDemandee(n)
  }

  const jours = joursOuverts(new Date(), 6)
  const dateAffichee = jours.includes(date) ? date : jours[0]
  const fermetures = exemplesFermetures()
  const rendezVous = lireRendezVous()
  const premier = service && premierCreneauLibre(jours, service.duree, rendezVous, fermetures)

  function choisirService(id) {
    const choisi = services.find((s) => s.id === id)
    const libre = premierCreneauLibre(jours, choisi.duree, rendezVous, fermetures)
    setServiceId(id)
    setDate(libre?.date ?? jours[0])
    setHeure(null)
    setEtape(2)
  }

  function confirmer() {
    const probleme = verifierCoordonnees(nom, telephone)
    if (probleme) return setErreur(probleme)
    // Entre-temps, le créneau a pu être pris ou être passé : on revérifie avant d'enregistrer.
    if (!etatDuJour(date, service.duree, lireRendezVous(), fermetures).libres.includes(heure)) {
      setHeure(null)
      setEtape(2)
      return setErreur("Ce créneau n'est plus libre : choisissez-en un autre.")
    }
    const rdv = creerRendezVous({ service, date, heure, nom, telephone })
    ecrireRendezVous([...lireRendezVous(), rdv])
    ecrireMonTelephone(rdv.telephone)
    setConfirme(rdv)
  }

  function recommencer() {
    setEtape(1)
    setServiceId(null)
    setDate(null)
    setHeure(null)
    setErreur(null)
    setConfirme(null)
  }

  if (confirme) {
    return (
      <section className="mx-auto max-w-xl">
        <h1 className="text-3xl font-bold">Demande envoyée</h1>
        <p className="mt-3 text-discret">
          Le salon va valider votre demande. Vous pourrez ensuite payer l'acompte dans « Mes prochains rendez-vous ».
        </p>
        <Recapitulatif service={service} date={confirme.date} heure={confirme.heure} />
        <div className="mt-8 flex flex-col gap-3">
          <a
            href={lienWhatsApp(lireNumeroSalon(), messageAuSalon(confirme, service.nom))}
            target="_blank"
            rel="noreferrer"
            className="bouton py-3.5 text-center"
          >
            Prévenir le salon sur WhatsApp
          </a>
          <p className="hidden text-center text-xs text-discret md:block">{NOTE_ORDINATEUR}</p>
          <button onClick={recommencer} className="py-3 text-sm text-discret underline">
            Prendre un autre rendez-vous
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-xl">
      {etape === 1 && <MesRendezVous />}

      <div className={etape === 1 ? 'mt-10 first:mt-0' : ''}>
        <div className="flex items-center justify-between text-sm text-discret">
          {etape > 1 ? (
            <button onClick={() => window.history.back()} className="-ml-2 min-h-11 px-2">
              ← Retour
            </button>
          ) : (
            <span />
          )}
          <span>Étape {etape} sur 3</span>
        </div>
        <div className="mt-2 h-1 rounded-full bg-trait">
          <div className="h-1 rounded-full bg-encre transition-all" style={{ width: `${(etape / 3) * 100}%` }} />
        </div>
        <h1 className="mt-6 text-3xl font-bold">{TITRES[etape]}</h1>
      </div>

      {etape === 1 && (
        <ul className="mt-6 flex flex-col gap-3">
          {services.map((s) => (
            <li key={s.id}>
              <button onClick={() => choisirService(s.id)} className="choix flex w-full items-center justify-between gap-4 px-5 py-4 text-left">
                <span>
                  <span className="block font-medium">{s.nom}</span>
                  <span className="text-sm text-discret">{formatDuree(s.duree)}</span>
                </span>
                <span className="font-semibold whitespace-nowrap">{formatFCFA(s.prix)}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {etape === 2 && service && (
        <div className="mt-6">
          <p className="text-discret">
            {service.nom} · {formatDuree(service.duree)}
          </p>
          {premier && !heure && (
            <button
              onClick={() => {
                setDate(premier.date)
                setHeure(premier.heure)
              }}
              className="carte mt-4 flex w-full items-center justify-between gap-4 p-4 text-left"
            >
              <span className="text-sm">
                Premier créneau libre
                <span className="block font-semibold first-letter:uppercase">
                  {formatJour(premier.date)} à {premier.heure.replace(':', 'h')}
                </span>
              </span>
              <span className="text-sm font-semibold">Choisir</span>
            </button>
          )}
          <div className="mt-6">
            <ChoixCreneau
              jours={jours}
              service={service}
              rendezVous={rendezVous}
              fermetures={fermetures}
              date={dateAffichee}
              heure={heure}
              onDate={(j) => {
                setDate(j)
                setHeure(null)
              }}
              onHeure={(h) => {
                setDate(dateAffichee)
                setHeure(h)
                setErreur(null)
              }}
            />
          </div>
          {erreur && (
            <p role="alert" className="mt-6 text-sm font-semibold">
              {erreur}
            </p>
          )}
          <button onClick={() => setEtape(3)} disabled={!heure} className="bouton-principal mt-8 w-full py-3.5">
            Continuer
          </button>
        </div>
      )}

      {etape === 3 && service && (
        <div className="mt-6">
          <Recapitulatif service={service} date={date} heure={heure} />
          <div className="mt-6 flex flex-col gap-4">
            <label className="block text-sm font-medium">
              Votre nom
              <input value={nom} onChange={(e) => setNom(e.target.value)} autoComplete="name" className="champ mt-2 w-full" />
            </label>
            <ChampTelephone label="Votre téléphone (WhatsApp)" valeur={telephone} onChange={setTelephone} />
          </div>
          {erreur && (
            <p role="alert" className="mt-4 text-sm font-semibold">
              {erreur}
            </p>
          )}
          <button onClick={confirmer} className="bouton-principal mt-8 w-full py-3.5">
            Envoyer la demande
          </button>
        </div>
      )}
    </section>
  )
}

function Recapitulatif({ service, date, heure }) {
  return (
    <div className="carte mt-6 p-5">
      <p className="font-semibold">{service.nom}</p>
      <p className="mt-1 first-letter:uppercase">
        {formatJour(date)} à {heure.replace(':', 'h')}
      </p>
      <p className="mt-1 text-sm text-discret">
        {formatDuree(service.duree)} · {formatFCFA(service.prix)}
      </p>
    </div>
  )
}
