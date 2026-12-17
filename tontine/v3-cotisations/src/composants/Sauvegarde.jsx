// Une copie du carnet dans un fichier : à garder ou à s'envoyer sur WhatsApp, au cas où le téléphone serait perdu.
import { useState } from 'react'
import { estUneTontine } from '../stockage.js'
import { versCle } from '../dates.js'

export default function Sauvegarde({ tontine, remplacer }) {
  const [message, setMessage] = useState(null)

  function telecharger() {
    const fichier = new Blob([JSON.stringify(tontine, null, 2)], { type: 'application/json' })
    const lien = document.createElement('a')
    lien.href = URL.createObjectURL(fichier)
    lien.download = `carnet-tontine-${versCle(new Date())}.json`
    lien.click()
    URL.revokeObjectURL(lien.href)
    setMessage({ erreur: false, texte: 'Copie téléchargée. Gardez-la, ou envoyez-la-vous sur WhatsApp.' })
  }

  async function restaurer(evenement) {
    const fichier = evenement.target.files?.[0]
    evenement.target.value = ''
    if (!fichier) return
    try {
      const copie = JSON.parse(await fichier.text())
      if (!estUneTontine(copie)) throw new Error()
      remplacer(() => copie, `Remplacer le carnet actuel par la copie « ${copie.nom} » ?`)
      setMessage({ erreur: false, texte: 'Carnet restauré.' })
    } catch {
      setMessage({ erreur: true, texte: "Ce fichier n'est pas une copie de carnet de tontine." })
    }
  }

  return (
    <div className="feuille mt-3 p-5">
      <p className="text-sm text-crayon">
        Le carnet n'existe que sur ce téléphone. Gardez-en une copie : si le téléphone est perdu ou le navigateur vidé, vous pourrez le restaurer.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button onClick={telecharger} className="bouton-trait">
          Télécharger une copie
        </button>
        <label className="bouton-trait inline-flex cursor-pointer items-center">
          Restaurer une copie
          <input type="file" accept="application/json,.json" onChange={restaurer} className="sr-only" />
        </label>
      </div>
      {message && (
        <p role={message.erreur ? 'alert' : 'status'} className={`mt-3 text-sm font-semibold ${message.erreur ? 'text-tampon' : ''}`}>
          {message.texte}
        </p>
      )}
    </div>
  )
}
