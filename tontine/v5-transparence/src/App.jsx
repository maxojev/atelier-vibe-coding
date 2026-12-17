import { useState } from 'react'
import { lireTontine, ecrireTontine } from './stockage.js'
import { synchroniser } from './calcul.js'
import { useEcran } from './navigation.js'
import Accueil from './pages/Accueil.jsx'
import Tour from './pages/Tour.jsx'
import Calendrier from './pages/Calendrier.jsx'
import Membres from './pages/Membres.jsx'
import Reglages from './pages/Reglages.jsx'

const onglets = [
  { id: 'accueil', libelle: 'Carnet' },
  { id: 'tour', libelle: 'Tour' },
  { id: 'calendrier', libelle: 'Ordre' },
  { id: 'membres', libelle: 'Membres' },
  { id: 'reglages', libelle: 'Réglages' },
]

export default function App() {
  const [page, allerA] = useEcran(onglets.map((o) => o.id), 'accueil')
  const [tontine, setTontine] = useState(lireTontine)
  const [sauvegardeRatee, setSauvegardeRatee] = useState(false)

  // Toute modification est aussitôt gardée sur le téléphone ; les tours suivent les membres et les règles.
  function enregistrer(nouvelle) {
    const alignee = synchroniser(nouvelle)
    setTontine(alignee)
    setSauvegardeRatee(!ecrireTontine(alignee))
  }

  const bouton = (onglet, classes) => (
    <button
      key={onglet.id}
      onClick={() => allerA(onglet.id)}
      aria-current={page === onglet.id ? 'page' : undefined}
      className={classes(page === onglet.id)}
    >
      {onglet.libelle}
    </button>
  )

  return (
    <div className="min-h-dvh">
      <header className="border-b border-encre/15 bg-papier">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-5 py-4">
          <p className="font-titre text-lg font-semibold">Carnet de tontine</p>
          <nav aria-label="Onglets" className="hidden gap-1 md:flex">
            {onglets.map((o) => bouton(o, (actif) => `min-h-11 rounded-md px-4 text-sm ${actif ? 'bg-encre text-page' : 'text-crayon hover:text-encre'}`))}
          </nav>
        </div>
      </header>

      {sauvegardeRatee && (
        <p role="alert" className="bg-tampon px-5 py-3 text-center text-sm font-semibold text-page">
          Attention : la dernière modification n'a pas pu être gardée sur ce téléphone (mémoire pleine ou navigation privée).
        </p>
      )}

      <main className="mx-auto max-w-2xl px-4 pt-6 pb-28 md:pb-12">
        {page === 'accueil' && <Accueil tontine={tontine} allerA={allerA} />}
        {page === 'tour' && <Tour tontine={tontine} enregistrer={enregistrer} />}
        {page === 'calendrier' && <Calendrier tontine={tontine} enregistrer={enregistrer} />}
        {page === 'membres' && <Membres tontine={tontine} enregistrer={enregistrer} />}
        {page === 'reglages' && <Reglages tontine={tontine} enregistrer={enregistrer} />}
      </main>

      <nav aria-label="Onglets" className="fixed inset-x-0 bottom-0 border-t border-encre/15 bg-papier/95 pb-[env(safe-area-inset-bottom)] md:hidden">
        <div className="mx-auto flex max-w-2xl">
          {onglets.map((o) => bouton(o, (actif) => `min-h-12 flex-1 text-sm ${actif ? 'font-semibold text-encre' : 'text-crayon'}`))}
        </div>
      </nav>
    </div>
  )
}
