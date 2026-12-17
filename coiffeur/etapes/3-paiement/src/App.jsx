import { useEcran } from './navigation.js'
import { salon } from './donnees.js'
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
  const [page, setPage] = useEcran(onglets.map((o) => o.id), 'accueil')

  return (
    <div className="min-h-dvh">
      {/* Ordinateur : en-tête en haut */}
      <header className="sticky top-0 z-10 hidden border-b border-trait bg-carte/90 backdrop-blur md:block">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-8 py-4">
          <button onClick={() => setPage('accueil')} className="text-lg font-bold">
            {salon.nom}
          </button>
          <nav aria-label="Onglets" className="flex gap-1">
            {onglets.map((onglet) => (
              <button
                key={onglet.id}
                onClick={() => setPage(onglet.id)}
                aria-current={page === onglet.id ? 'page' : undefined}
                className={`min-h-11 rounded-full px-4 text-sm font-medium transition ${
                  page === onglet.id ? 'bg-encre text-white' : 'text-discret hover:text-encre'
                }`}
              >
                {onglet.libelle}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-md px-5 pt-8 pb-32 md:max-w-4xl md:px-8 md:pt-12 md:pb-16">
        {page === 'accueil' && <Accueil allerA={setPage} />}
        {page === 'services' && <Services allerA={setPage} />}
        {page === 'rendez-vous' && <RendezVous />}
        {page === 'agenda' && <Agenda />}
      </main>

      {/* Téléphone : onglets en bas, sous le pouce */}
      <nav aria-label="Onglets" className="fixed inset-x-0 bottom-0 border-t border-trait bg-carte/90 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
        <ul className="mx-auto flex max-w-md">
          {onglets.map((onglet) => (
            <li key={onglet.id} className="flex-1">
              <button
                onClick={() => setPage(onglet.id)}
                aria-current={page === onglet.id ? 'page' : undefined}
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
