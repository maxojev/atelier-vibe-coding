import { services } from '../donnees.js'
import { formatFCFA } from '../argent.js'
import { formatDuree } from '../temps.js'

export default function Services({ allerA }) {
  return (
    <section className="mx-auto max-w-2xl">
      <h1 className="text-3xl font-bold">Services et prix</h1>
      <p className="mt-2 text-discret">Prix indicatifs, à confirmer au salon selon la longueur des cheveux.</p>

      <ul className="carte mt-8 px-5">
        {services.map((service) => (
          <li key={service.id} className="flex items-center justify-between gap-4 border-b border-trait py-4 last:border-0">
            <div>
              <p className="font-medium">{service.nom}</p>
              <p className="mt-0.5 text-sm text-discret">{formatDuree(service.duree)}</p>
            </div>
            <p className="font-semibold whitespace-nowrap">{formatFCFA(service.prix)}</p>
          </li>
        ))}
      </ul>

      {allerA && (
        <button onClick={() => allerA('rendez-vous')} className="bouton-principal mt-8 w-full py-3.5 md:w-auto md:px-8">
          Prendre rendez-vous
        </button>
      )}
    </section>
  )
}
