// Réglage du numéro WhatsApp du salon, pour envoyer de vrais messages pendant la démo.
import { useState } from 'react'
import { lireNumeroSalon, ecrireNumeroSalon } from '../stockage.js'
import { verifierTelephone } from '../telephone.js'
import ChampTelephone from './ChampTelephone.jsx'

export const NOTE_ORDINATEUR =
  "Sur ordinateur, WhatsApp Web doit être relié à votre téléphone. Le plus simple : faites ce test sur téléphone."

export default function ReglageWhatsApp() {
  const [numero, setNumero] = useState(lireNumeroSalon)
  const [message, setMessage] = useState(null)

  function enregistrer() {
    const probleme = verifierTelephone(numero)
    if (probleme) return setMessage(probleme)
    ecrireNumeroSalon(numero.trim())
    setMessage('Numéro enregistré.')
  }

  return (
    <div className="carte mt-12 p-5">
      <h2 className="font-semibold">Numéro WhatsApp du salon</h2>
      <p className="mt-1 text-sm text-discret">
        Les messages « Prévenir le salon » arrivent sur ce numéro. Mettez un vrai numéro pour un test réel.
      </p>
      <div className="mt-4">
        <ChampTelephone
          label="Numéro du salon"
          valeur={numero}
          onChange={(valeur) => {
            setNumero(valeur)
            setMessage(null)
          }}
        />
      </div>
      <button onClick={enregistrer} className="bouton-principal mt-3 w-full py-3 text-sm md:w-auto md:px-6">
        Enregistrer
      </button>
      {message && (
        <p role="status" className="mt-2 text-sm">
          {message}
        </p>
      )}
      <p className="mt-3 text-xs text-discret">
        {NOTE_ORDINATEUR}
      </p>
    </div>
  )
}
