// Paiement de l'acompte par Mobile Money, une fois le rendez-vous validé par le salon.
// SIMULÉ : aucun argent ne circule.
import { useState } from 'react'
import { formatFCFA } from '../argent.js'
import { OPERATEURS, montantAcompte, simulerPaiement } from '../paiement.js'

export default function Paiement({ rdv, onPaye }) {
  const [operateur, setOperateur] = useState(OPERATEURS[0])
  const [numero, setNumero] = useState(rdv.telephone)
  const [enCours, setEnCours] = useState(false)
  const [erreur, setErreur] = useState(null)
  const acompte = montantAcompte(rdv.prix)

  async function payer() {
    setErreur(null)
    setEnCours(true)
    try {
      onPaye(await simulerPaiement({ operateur, numero, montant: acompte }))
    } catch (e) {
      setErreur(e.message)
    } finally {
      setEnCours(false)
    }
  }

  return (
    <div className="mt-3 border-t border-trait pt-3">
      <p className="text-sm">
        Le salon a validé. Payez l'acompte de <strong>{formatFCFA(acompte)}</strong> pour bloquer votre place.
      </p>
      <div className="mt-3 flex gap-2">
        {OPERATEURS.map((o) => (
          <button key={o} onClick={() => setOperateur(o)} disabled={enCours} aria-pressed={o === operateur} className={`flex-1 choix py-2 text-sm ${o === operateur ? 'choix-actif' : ''}`}>
            {o}
          </button>
        ))}
      </div>
      <label className="mt-3 block text-sm">
        Numéro {operateur}
        <input value={numero} onChange={(e) => setNumero(e.target.value)} inputMode="tel" className="mt-1 w-full champ" />
      </label>
      {erreur && (
        <p role="alert" className="mt-2 font-semibold">
          {erreur}
        </p>
      )}
      <button onClick={payer} disabled={enCours} className="mt-3 w-full bouton-principal py-3">
        {enCours ? 'Validez sur votre téléphone…' : `Payer ${formatFCFA(acompte)}`}
      </button>
      <p className="mt-2 text-xs text-discret">Paiement simulé : aucun argent n'est prélevé.</p>
    </div>
  )
}
