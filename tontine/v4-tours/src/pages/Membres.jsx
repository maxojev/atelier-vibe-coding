import { useState } from 'react'
import { verifierMembre, ajouterMembre, modifierMembre, retirerMembre } from '../membres.js'
import { peutRetirer, peutAjouter, membresActifs, bilanMembres } from '../calcul.js'
import { formatFCFA } from '../argent.js'
import ChampTelephone from '../composants/ChampTelephone.jsx'

const VIDE = { nom: '', telephone: '' }

export default function Membres({ tontine, enregistrer }) {
  const [fiche, setFiche] = useState(VIDE)
  const [enCours, setEnCours] = useState(null) // id du membre modifié, 'nouveau' ou null
  const [erreur, setErreur] = useState(null)
  const actifs = membresActifs(tontine)
  const partis = tontine.membres.filter((m) => m.parti)
  const ajoutImpossible = peutAjouter(tontine)

  function ouvrir(id) {
    const membre = tontine.membres.find((m) => m.id === id)
    setFiche(membre ? { nom: membre.nom, telephone: membre.telephone } : VIDE)
    setEnCours(id)
    setErreur(null)
  }

  function valider() {
    const idModifie = enCours === 'nouveau' ? null : enCours
    const probleme = verifierMembre(tontine, fiche, idModifie)
    if (probleme) return setErreur(probleme)
    enregistrer(idModifie ? modifierMembre(tontine, idModifie, fiche) : ajouterMembre(tontine, fiche))
    setEnCours(null)
  }

  function retirer() {
    const membre = tontine.membres.find((m) => m.id === enCours)
    const interdit = peutRetirer(tontine, enCours)
    if (interdit) return setErreur(interdit)
    const { verse } = bilanMembres(tontine).find((l) => l.id === enCours)
    const rappel = verse > 0 ? ` ${membre.nom} a versé ${formatFCFA(verse)} depuis le début : le groupe décide, hors de l'appli, de ce qui lui est rendu.` : ''
    if (!window.confirm(`Retirer ${membre.nom} du groupe ? Son tour sera supprimé.${rappel}`)) return
    enregistrer(retirerMembre(tontine, enCours))
    setEnCours(null)
  }

  const formulaire = (classe) => (
    <div className={classe}>
      <label className="block text-sm font-medium">
        Nom
        <input value={fiche.nom} onChange={(e) => setFiche({ ...fiche, nom: e.target.value })} className="champ mt-2 w-full" autoFocus />
      </label>
      <div className="mt-4">
        <ChampTelephone label="Téléphone (WhatsApp)" valeur={fiche.telephone} onChange={(telephone) => setFiche({ ...fiche, telephone })} />
      </div>
      {erreur && (
        <p role="alert" className="mt-3 text-sm font-semibold text-tampon">
          {erreur}
        </p>
      )}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <button onClick={valider} className="bouton-encre">
          {enCours === 'nouveau' ? 'Ajouter' : 'Enregistrer'}
        </button>
        <button onClick={() => setEnCours(null)} className="bouton-trait">
          Annuler
        </button>
        {enCours !== 'nouveau' && (
          <button onClick={retirer} className="ml-auto min-h-11 px-2 text-sm text-tampon underline">
            Retirer du groupe
          </button>
        )}
      </div>
    </div>
  )

  return (
    <section>
      <h1 className="text-3xl font-semibold">Membres</h1>
      <p className="mt-1 text-sm text-crayon">{actifs.length} personnes dans le groupe. Touchez un nom pour le modifier.</p>

      <ol className="page-carnet mt-6">
        {actifs.map((membre, i) => (
          <li key={membre.id}>
            <button onClick={() => ouvrir(membre.id)} aria-expanded={enCours === membre.id} className="ligne-carnet w-full text-left">
              <span className="chiffre absolute bottom-2.5 left-0 w-10 text-right text-sm text-crayon">{i + 1}.</span>
              <span className="min-w-0 flex-1 font-medium break-words">{membre.nom}</span>
              <span className="chiffre shrink-0 text-xs text-crayon">{membre.telephone}</span>
            </button>
            {enCours === membre.id && <div className="px-3 pb-3">{formulaire('rounded-md border border-encre/20 bg-papier p-4')}</div>}
          </li>
        ))}
      </ol>

      {enCours === 'nouveau' ? (
        formulaire('feuille mt-6 p-5')
      ) : ajoutImpossible ? (
        <p className="mt-6 text-sm text-crayon">{ajoutImpossible}</p>
      ) : (
        <button onClick={() => ouvrir('nouveau')} className="bouton-trait mt-6 w-full md:w-auto">
          Ajouter un membre
        </button>
      )}

      {partis.length > 0 && (
        <>
          <h2 className="mt-12 text-xl font-semibold">Ont quitté le groupe</h2>
          <ul className="mt-3 text-sm text-crayon">
            {partis.map((m) => (
              <li key={m.id} className="border-b border-ligne py-2">
                {m.nom}
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
