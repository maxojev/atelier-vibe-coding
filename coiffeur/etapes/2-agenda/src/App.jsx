import { useState } from 'react'
import Accueil from './pages/Accueil.jsx'
import Services from './pages/Services.jsx'
import RendezVous from './pages/RendezVous.jsx'
import Agenda from './pages/Agenda.jsx'

// "Agenda" est la partie réservée au salon. Dans ce MVP, tout le monde peut l'ouvrir.
const onglets = [
  { id: 'accueil', libelle: 'Accueil' },
  { id: 'services', libelle: 'Services' },
  { id: 'rendez-vous', libelle: 'Rendez-vous' },
  { id: 'agenda', libelle: 'Agenda' },
]

export default function App() {
  const [page, setPage] = useState('accueil')

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col">
      <main className="flex-1 px-5 pt-6 pb-24">
        {page === 'accueil' && <Accueil allerA={setPage} />}
        {page === 'services' && <Services />}
        {page === 'rendez-vous' && <RendezVous />}
        {page === 'agenda' && <Agenda />}
      </main>

      <nav className="fixed inset-x-0 bottom-0 border-t border-trait bg-carte/90 backdrop-blur">
        <ul className="mx-auto flex max-w-md">
          {onglets.map((onglet) => (
            <li key={onglet.id} className="flex-1">
              <button
                onClick={() => setPage(onglet.id)}
                className={`w-full py-4 text-sm whitespace-nowrap ${
                  page === onglet.id ? 'font-semibold text-encre' : 'text-discret'
                }`}
              >
                {onglet.libelle}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
