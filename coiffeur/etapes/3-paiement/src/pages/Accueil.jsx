import { salon, services } from '../donnees.js'
import { formatFCFA } from '../argent.js'

export default function Accueil({ allerA }) {
  return (
    <section className="md:grid md:grid-cols-2 md:items-center md:gap-16">
      <div>
        <p className="text-sm text-discret">
          {salon.quartier}, {salon.ville}
        </p>
        <h1 className="mt-2 text-4xl font-bold md:text-5xl">{salon.nom}</h1>
        <p className="mt-4 text-discret">{salon.horaires}</p>

        <div className="mt-10 flex flex-col gap-3 md:flex-row">
          <button onClick={() => allerA('rendez-vous')} className="bouton-principal px-6 py-3.5 whitespace-nowrap">
            Prendre rendez-vous
          </button>
          <button onClick={() => allerA('services')} className="bouton px-6 py-3.5 whitespace-nowrap">
            Services et prix
          </button>
        </div>
        <a href={`tel:${salon.telephone.replaceAll(' ', '')}`} className="mt-4 inline-flex min-h-11 items-center text-sm text-discret underline">
          Appeler le salon : {salon.telephone}
        </a>
      </div>

      <div className="carte mt-12 p-6 md:mt-0">
        <h2 className="text-sm font-medium text-discret">Les plus demandés</h2>
        <ul className="mt-4 flex flex-col gap-4">
          {services.slice(0, 3).map((service) => (
            <li key={service.id} className="flex items-baseline justify-between gap-4">
              <span className="font-medium">{service.nom}</span>
              <span className="text-discret whitespace-nowrap">{formatFCFA(service.prix)}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
