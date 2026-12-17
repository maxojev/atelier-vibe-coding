// Paiement d'un acompte par Mobile Money. SIMULÉ : aucun argent ne circule.
import { useState } from 'react'
import { formatFCFA } from '../argent.js'
import { OPERATEURS, montantAcompte, simulerPaiement } from '../paiement.js'
import { modifierRendezVous } from '../rendezvous.js'
import { lireRendezVous, ecrireRendezVous } from '../stockage.js'

export default function Paiement({ rdv, onPaye }) {
  const [mode, setMode] = useState(null) // null, 'mobile' ou 'salon'
  const [operateur, setOperateur] = useState(OPERATEURS[0])
  const [numero, setNumero] = useState(rdv.telephone)
  const [enCours, setEnCours] = useState(false)
  const [erreur, setErreur] = useState(null)
  const acompte = montantAcompte(rdv.prix)

  async function payer() {
    setErreur(null)
    setEnCours(true)
    try {
      const recu = await simulerPaiement({ operateur, numero, montant: acompte })
      ecrireRendezVous(modifierRendezVous(lireRendezVous(), rdv.id, { paiement: recu }))
      onPaye(recu)
    } catch (e) {
      setErreur(e.message)
    } finally {
      setEnCours(false)
    }
  }

  if (rdv.paiement) {
    return (
      <div className="mt-5 border-2 border-encre p-4">
        <p className="font-semibold">Acompte payé : {formatFCFA(rdv.paiement.montant)}</p>
        <p className="text-sm text-discret">
          {rdv.paiement.operateur} · référence {rdv.paiement.reference}
        </p>
        <p className="mt-2 text-sm">Reste à payer au salon : {formatFCFA(rdv.prix - rdv.paiement.montant)}</p>
        <p className="mt-2 text-xs text-discret">Paiement simulé pour l'atelier.</p>
      </div>
    )
  }

  return (
    <div className="mt-5">
      <h2 className="font-semibold">Réserver votre place</h2>
      <div className="mt-2 grid grid-cols-2 gap-2">
        <button onClick={() => setMode('mobile')} className={`border-2 border-encre py-3 ${mode === 'mobile' ? 'bg-encre text-white' : ''}`}>
          Acompte de {formatFCFA(acompte)}
        </button>
        <button onClick={() => setMode('salon')} className={`border-2 border-encre py-3 ${mode === 'salon' ? 'bg-encre text-white' : ''}`}>
          Tout payer au salon
        </button>
      </div>

      {mode === 'salon' && <p className="mt-3 text-sm">Vous réglerez {formatFCFA(rdv.prix)} sur place.</p>}

      {mode === 'mobile' && (
        <div className="mt-4 border-2 border-encre p-4">
          <div className="flex gap-2">
            {OPERATEURS.map((o) => (
              <button key={o} onClick={() => setOperateur(o)} className={`flex-1 border-2 border-encre py-2 text-sm ${o === operateur ? 'bg-encre text-white' : ''}`}>
                {o}
              </button>
            ))}
          </div>
          <label className="mt-3 block text-sm">
            Numéro {operateur}
            <input value={numero} onChange={(e) => setNumero(e.target.value)} inputMode="tel" className="mt-1 w-full border-2 border-encre px-3 py-2" />
          </label>
          {erreur && <p className="mt-2 font-semibold">{erreur}</p>}
          <button onClick={payer} disabled={enCours} className="mt-3 w-full border-2 border-encre bg-encre py-3 font-semibold text-white disabled:opacity-60">
            {enCours ? 'Validez sur votre téléphone…' : `Payer ${formatFCFA(acompte)}`}
          </button>
          <p className="mt-2 text-xs text-discret">Paiement simulé : aucun argent n'est prélevé.</p>
        </div>
      )}
    </div>
  )
}
