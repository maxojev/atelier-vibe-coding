import { salon } from '../donnees.js'

export default function Accueil({ allerA }) {
  return (
    <section>
      <p className="text-sm text-discret">
        {salon.quartier}, {salon.ville}
      </p>
      <h1 className="mt-1 text-3xl font-bold">{salon.nom}</h1>
      <p className="mt-2 text-discret">{salon.horaires}</p>

      <div className="mt-8 flex flex-col gap-3">
        <button onClick={() => allerA('rendez-vous')} className="bouton-principal py-3">
          Prendre rendez-vous
        </button>
        <button onClick={() => allerA('services')} className="bouton py-3">
          Voir les services et les prix
        </button>
        <a href={`tel:${salon.telephone.replaceAll(' ', '')}`} className="bouton py-3 text-center">
          Appeler : {salon.telephone}
        </a>
      </div>
    </section>
  )
}
