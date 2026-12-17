import { tontineExemple } from '../donnees.js'

export default function Membres() {
  return (
    <section>
      <h1 className="text-2xl font-bold text-gray-900">👥 Membres</h1>
      <ul className="mt-6 space-y-3">
        {tontineExemple.membres.map((membre) => (
          <li key={membre.id} className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-lg shadow-purple-100">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-pink-500 font-bold text-white">
              {membre.nom[0]}
            </span>
            <div>
              <p className="font-semibold text-gray-900">{membre.nom}</p>
              <p className="text-sm text-gray-500">{membre.telephone}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
