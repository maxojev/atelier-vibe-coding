import { salon } from '../donnees.js'

export default function Accueil({ allerA }) {
  return (
    <section>
      <p className="text-sm text-discret">
        {salon.quartier}, {salon.ville}
      </p>
      <h1 className="mt-1 text-3xl font-semibold">{salon.nom}</h1>
      <p className="mt-3 text-discret">{salon.horaires}</p>

      <button
        onClick={() => allerA('rendez-vous')}
        className="mt-8 w-full rounded-xl bg-accent py-4 font-semibold text-white"
      >
        Prendre rendez-vous
      </button>
      <button
        onClick={() => allerA('services')}
        className="mt-3 w-full rounded-xl border border-trait bg-carte py-4 font-medium"
      >
        Voir les services et les prix
      </button>

      <a href={`tel:${salon.telephone.replaceAll(' ', '')}`} className="mt-8 block text-center text-sm text-discret">
        Appeler le salon : {salon.telephone}
      </a>
    </section>
  )
}
