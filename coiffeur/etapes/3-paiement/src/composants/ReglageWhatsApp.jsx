// Réglage du numéro WhatsApp du salon, pour envoyer de vrais messages pendant la démo.
import { useState } from 'react'
import { lireNumeroSalon, ecrireNumeroSalon } from '../stockage.js'

export const NOTE_ORDINATEUR =
  "Sur ordinateur, WhatsApp Web doit être relié à votre téléphone. Le plus simple : faites ce test sur téléphone."

export default function ReglageWhatsApp() {
  const [numero, setNumero] = useState(lireNumeroSalon)
  const [message, setMessage] = useState(null)

  function enregistrer() {
    if (numero.replace(/\D/g, '').length < 8) return setMessage('Le numéro semble incomplet.')
    ecrireNumeroSalon(numero.trim())
    setMessage('Numéro enregistré.')
  }

  return (
    <div className="carte mt-12 p-5">
      <h2 className="font-semibold">Numéro WhatsApp du salon</h2>
      <p className="mt-1 text-sm text-discret">
        Les messages « Prévenir le salon » arrivent sur ce numéro. Mettez un vrai numéro pour un test réel.
      </p>
      <div className="mt-4 flex gap-2">
        <input
          value={numero}
          onChange={(e) => {
            setNumero(e.target.value)
            setMessage(null)
          }}
          inputMode="tel"
          aria-label="Numéro WhatsApp du salon"
          className="champ min-w-0 flex-1"
        />
        <button onClick={enregistrer} className="bouton-principal px-5 text-sm">
          Enregistrer
        </button>
      </div>
      {message && <p className="mt-2 text-sm">{message}</p>}
      <p className="mt-3 text-xs text-discret">
        Avec l'indicatif (+229 Bénin, +228 Togo), ou sans : le Bénin est choisi par défaut. {NOTE_ORDINATEUR}
      </p>
    </div>
  )
}
