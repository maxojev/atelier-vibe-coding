import { tontineExemple } from '../donnees.js'

export default function Membres() {
  return (
    <section>
      <h1 className="text-3xl font-semibold">Membres</h1>
      <p className="mt-1 text-sm text-crayon">{tontineExemple.membres.length} personnes dans le groupe</p>

      <ol className="page-carnet mt-6">
        {tontineExemple.membres.map((membre, i) => (
          <li key={membre.id} className="ligne-carnet">
            <span className="chiffre absolute bottom-2.5 left-0 w-10 text-right text-sm text-crayon">{i + 1}.</span>
            <span className="min-w-0 flex-1 truncate font-medium">{membre.nom}</span>
            <span className="chiffre shrink-0 text-xs text-crayon">{membre.telephone}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}
