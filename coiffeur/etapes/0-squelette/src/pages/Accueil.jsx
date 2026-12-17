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
        <button onClick={() => allerA('rendez-vous')} className="border-2 border-encre bg-encre py-3 font-semibold text-white">
          Prendre rendez-vous
        </button>
        <button onClick={() => allerA('services')} className="border-2 border-encre py-3 font-semibold">
          Voir les services et les prix
        </button>
        <a href={`tel:${salon.telephone.replaceAll(' ', '')}`} className="border-2 border-encre py-3 text-center font-semibold">
          Appeler : {salon.telephone}
        </a>
      </div>
    </section>
  )
}
