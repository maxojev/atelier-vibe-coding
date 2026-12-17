// La caisse du tour : ce qui est noté sur ce qui est attendu.
import { formatFCFA } from '../argent.js'
import { attenduParTour, caisseDuTour } from '../calcul.js'

export default function Caisse({ tontine, numero }) {
  const caisse = caisseDuTour(tontine, numero)
  const attendu = attenduParTour(tontine)
  return (
    <div>
      <p className="text-sm text-crayon">Caisse du tour</p>
      <p className="chiffre mt-1 text-2xl font-semibold whitespace-nowrap">
        {formatFCFA(caisse)} <span className="text-sm font-normal text-crayon">sur {formatFCFA(attendu)}</span>
      </p>
      <div className="mt-2 h-2 rounded-full bg-ligne">
        <div className="h-2 rounded-full bg-encre transition-all" style={{ width: `${attendu ? (caisse / attendu) * 100 : 0}%` }} />
      </div>
    </div>
  )
}
