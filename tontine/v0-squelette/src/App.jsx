import { useState } from 'react'
import Accueil from './pages/Accueil.jsx'
import Membres from './pages/Membres.jsx'

export default function App() {
  const [page, setPage] = useState('accueil')

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <div className="mx-auto max-w-md px-4 pt-6 pb-28">
        {page === 'accueil' && <Accueil />}
        {page === 'membres' && <Membres />}
      </div>
      <nav className="fixed inset-x-0 bottom-0 border-t border-purple-100 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-md">
          <button onClick={() => setPage('accueil')} className={`flex-1 py-4 text-sm font-medium ${page === 'accueil' ? 'text-purple-600' : 'text-gray-500'}`}>
            🏠 Accueil
          </button>
          <button onClick={() => setPage('membres')} className={`flex-1 py-4 text-sm font-medium ${page === 'membres' ? 'text-purple-600' : 'text-gray-500'}`}>
            👥 Membres
          </button>
        </div>
      </nav>
    </div>
  )
}
