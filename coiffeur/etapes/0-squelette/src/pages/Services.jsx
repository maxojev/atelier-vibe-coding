import { services } from '../donnees.js'
import { formatFCFA } from '../argent.js'
import { formatDuree } from '../temps.js'

export default function Services() {
  return (
    <section>
      <h1 className="text-2xl font-semibold">Services et prix</h1>
      <ul className="mt-5 divide-y divide-trait rounded-xl border border-trait bg-carte">
        {services.map((service) => (
          <li key={service.id} className="flex items-center justify-between px-4 py-4">
            <div>
              <p className="font-medium">{service.nom}</p>
              <p className="text-sm text-discret">{formatDuree(service.duree)}</p>
            </div>
            <p className="font-semibold">{formatFCFA(service.prix)}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
