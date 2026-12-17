import { useState } from 'react'
import { verifierRegles } from '../membres.js'
import { verifierChangementRegles, membresActifs, tourEnCours, nouveauCycle } from '../calcul.js'
import { formatFCFA } from '../argent.js'
import { reinitialiser, commencerVide } from '../stockage.js'
import Sauvegarde from '../composants/Sauvegarde.jsx'

const depuis = (t) => ({ nom: t.nom, montant: String(t.montant), rythme: t.rythme, debut: t.debut })

export default function Reglages({ tontine, enregistrer }) {
  const [regles, setRegles] = useState(depuis(tontine))
  const [message, setMessage] = useState(null)

  const montant = Number(regles.montant.replace(/\s/g, ''))
  const nombre = membresActifs(tontine).length
  const cycleTermine = tontine.tours.length > 0 && !tourEnCours(tontine)

  function valider() {
    const nouvelles = { ...regles, montant, nom: regles.nom.trim() }
    const probleme = verifierRegles(nouvelles) ?? verifierChangementRegles(tontine, nouvelles)
    if (probleme) return setMessage({ erreur: true, texte: probleme })
    enregistrer({ ...tontine, ...nouvelles })
    setMessage({ erreur: false, texte: 'Règles enregistrées.' })
  }

  // `fabriquer` n'est appelé qu'après confirmation : annuler ne doit rien effacer.
  function remplacer(fabriquer, question) {
    if (!window.confirm(question)) return
    const nouvelle = fabriquer()
    enregistrer(nouvelle)
    setRegles(depuis(nouvelle))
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
            Avec {nombre} membres, chaque tour la caisse fait {formatFCFA(montant * nombre)}. Les cotisations déjà notées gardent leur montant.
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

      <h2 className="mt-12 text-xl font-semibold">Copie de sécurité</h2>
      <Sauvegarde tontine={tontine} remplacer={remplacer} />

      <h2 className="mt-12 text-xl font-semibold">Le carnet</h2>
      <div className="mt-3 flex flex-col items-start gap-1">
        {cycleTermine && (
          <button
            onClick={() => remplacer(() => nouveauCycle(tontine), 'Commencer un nouveau cycle avec les mêmes membres, dans le même ordre ? Le cycle terminé reste gardé.')}
            className="bouton-encre mb-3 w-full md:w-auto"
          >
            Commencer un nouveau cycle
          </button>
        )}
        <button
          onClick={() => remplacer(commencerVide, 'Effacer ce carnet et commencer votre propre tontine, sans membres ?')}
          className="min-h-11 text-sm text-crayon underline"
        >
          Commencer ma propre tontine (carnet vide)
        </button>
        <button
          onClick={() => remplacer(reinitialiser, "Effacer ce carnet et remettre l'exemple des commerçantes de Dantokpa ?")}
          className="min-h-11 text-sm text-crayon underline"
        >
          Remettre la tontine d'exemple
        </button>
      </div>
    </section>
  )
}
