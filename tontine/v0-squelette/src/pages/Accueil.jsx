import { tontineExemple, MENTION } from '../donnees.js'
import { formatFCFA } from '../argent.js'

export default function Accueil() {
  const { nom, montant, membres } = tontineExemple
  return (
    <section>
      <div className="rounded-3xl bg-gradient-to-r from-purple-600 to-indigo-600 p-6 text-white shadow-xl shadow-purple-200">
        <p className="text-sm opacity-80">✨ Ma tontine</p>
        <h1 className="mt-1 text-2xl font-bold">{nom}</h1>
        <p className="mt-4 text-4xl font-extrabold">{formatFCFA(montant * membres.length)}</p>
        <p className="text-sm opacity-80">Caisse par tour 💰</p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white p-4 shadow-lg shadow-purple-100">
          <p className="text-2xl">👥</p>
          <p className="mt-2 text-2xl font-bold text-gray-900">{membres.length}</p>
          <p className="text-sm text-gray-500">Membres</p>
        </div>
        <div className="rounded-2xl bg-white p-4 shadow-lg shadow-purple-100">
          <p className="text-2xl">📅</p>
          <p className="mt-2 text-2xl font-bold text-gray-900">{formatFCFA(montant)}</p>
          <p className="text-sm text-gray-500">Par semaine</p>
        </div>
      </div>

      <p className="mt-6 rounded-2xl bg-white/70 p-4 text-xs text-gray-500">ℹ️ {MENTION}</p>
    </section>
  )
}
