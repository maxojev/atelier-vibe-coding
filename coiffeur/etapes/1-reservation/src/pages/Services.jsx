import { services } from '../donnees.js'
import { formatFCFA } from '../argent.js'
import { formatDuree } from '../temps.js'

export default function Services() {
  return (
    <section>
      <h1 className="text-2xl font-bold">Services et prix</h1>
      <ul className="mt-5 carte px-4">
        {services.map((service) => (
          <li key={service.id} className="flex items-baseline justify-between gap-4 border-b border-trait py-3 last:border-0">
            <div>
              <p className="font-semibold">{service.nom}</p>
              <p className="text-sm text-discret">{formatDuree(service.duree)}</p>
            </div>
            <p className="font-semibold whitespace-nowrap">{formatFCFA(service.prix)}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
