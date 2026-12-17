import { useState } from 'react'
import { verifierRegles } from '../membres.js'
import { formatFCFA } from '../argent.js'
import { reinitialiser } from '../stockage.js'

export default function Reglages({ tontine, enregistrer }) {
  const [regles, setRegles] = useState({ nom: tontine.nom, montant: String(tontine.montant), rythme: tontine.rythme, debut: tontine.debut })
  const [message, setMessage] = useState(null)

  const montant = Number(regles.montant.replace(/\s/g, ''))

  function valider() {
    const nouvelles = { ...regles, montant }
    const probleme = verifierRegles(nouvelles)
    if (probleme) return setMessage({ erreur: true, texte: probleme })
    enregistrer({ ...tontine, ...nouvelles, nom: nouvelles.nom.trim() })
    setMessage({ erreur: false, texte: 'Règles enregistrées.' })
  }

  function remettreExemple() {
    if (!window.confirm("Effacer la tontine et remettre l'exemple des commerçantes de Dantokpa ?")) return
    const exemple = reinitialiser()
    enregistrer(exemple)
    setRegles({ nom: exemple.nom, montant: String(exemple.montant), rythme: exemple.rythme, debut: exemple.debut })
    setMessage(null)
  }

  const changer = (champ) => (e) => {
    setRegles({ ...regles, [champ]: e.target.value })
    setMessage(null)
  }

  return (
    <section>
      <h1 className="text-3xl font-semibold">Règles du groupe</h1>
      <p className="mt-1 text-sm text-crayon">Ce que le groupe a décidé ensemble.</p>

      <div className="feuille mt-6 flex flex-col gap-5 p-5">
        <label className="block text-sm font-medium">
          Nom de la tontine
          <input value={regles.nom} onChange={changer('nom')} className="champ mt-2 w-full" />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="block text-sm font-medium">
            Cotisation (FCFA)
            <input value={regles.montant} onChange={changer('montant')} inputMode="numeric" className="champ chiffre mt-2 w-full" />
          </label>
          <label className="block text-sm font-medium">
            Rythme
            <select value={regles.rythme} onChange={changer('rythme')} className="champ mt-2 w-full">
              <option value="semaine">Chaque semaine</option>
              <option value="mois">Chaque mois</option>
            </select>
          </label>
        </div>
        <label className="block text-sm font-medium">
          Premier tour
          <input type="date" value={regles.debut} onChange={changer('debut')} className="champ mt-2 w-full" />
        </label>
        {montant > 0 && Number.isInteger(montant) && (
          <p className="text-sm text-crayon">
            Avec {tontine.membres.length} membres, chaque tour la caisse fait {formatFCFA(montant * tontine.membres.length)}.
          </p>
        )}
      </div>

      {message && (
        <p role={message.erreur ? 'alert' : 'status'} className={`mt-4 text-sm font-semibold ${message.erreur ? 'text-tampon' : ''}`}>
          {message.texte}
        </p>
      )}
      <button onClick={valider} className="bouton-encre mt-6 w-full md:w-auto">
        Enregistrer les règles
      </button>

      <button onClick={remettreExemple} className="mt-12 block text-sm text-crayon underline">
        Remettre la tontine d'exemple
      </button>
    </section>
  )
}
