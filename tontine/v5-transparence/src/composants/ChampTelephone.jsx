// Saisie d'un numéro : le pays (indicatif) dans une liste, puis le numéro local.
// La valeur échangée est le numéro complet : "+229 01 97 12 34 56".
import { PAYS, paysDe, separerTelephone, assemblerTelephone } from '../telephone.js'

export default function ChampTelephone({ label, valeur, onChange }) {
  const { indicatif, local } = separerTelephone(valeur)

  return (
    <div className="text-sm font-medium">
      <span>{label}</span>
      <div className="mt-2 flex gap-2">
        <select
          value={indicatif}
          onChange={(e) => onChange(assemblerTelephone(e.target.value, local))}
          aria-label={`${label} : pays`}
          className="champ w-32 shrink-0 font-normal"
        >
          {PAYS.map((p) => (
            <option key={p.indicatif} value={p.indicatif}>
              {p.nom} +{p.indicatif}
            </option>
          ))}
        </select>
        <input
          value={local}
          onChange={(e) => onChange(assemblerTelephone(indicatif, e.target.value))}
          inputMode="tel"
          autoComplete="tel-national"
          placeholder={paysDe(indicatif).exemple}
          aria-label={label}
          className="champ min-w-0 flex-1 font-normal"
        />
      </div>
    </div>
  )
}
