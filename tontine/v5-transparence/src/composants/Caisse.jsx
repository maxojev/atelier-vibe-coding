// La caisse du tour : ce qui est noté sur ce qui est attendu.
import { formatFCFA } from '../argent.js'
import { attenduDuTour, caisseDuTour } from '../calcul.js'

export default function Caisse({ tontine, numero }) {
  const caisse = caisseDuTour(tontine, numero)
  const attendu = attenduDuTour(tontine, numero)
  return (
    <span className="block">
      <span className="block text-sm text-crayon">Caisse du tour</span>
      <span className="chiffre mt-1 block text-2xl font-semibold whitespace-nowrap">
        {formatFCFA(caisse)} <span className="text-sm font-normal text-crayon">sur {formatFCFA(attendu)}</span>
      </span>
      <span
        role="progressbar"
        aria-label="Caisse du tour"
        aria-valuemin={0}
        aria-valuemax={attendu}
        aria-valuenow={caisse}
        aria-valuetext={`${formatFCFA(caisse)} sur ${formatFCFA(attendu)}`}
        className="mt-2 block h-2 rounded-full bg-ligne"
      >
        <span className="block h-2 rounded-full bg-encre transition-all" style={{ width: `${attendu ? Math.min(100, (caisse / attendu) * 100) : 0}%` }} />
      </span>
    </span>
  )
}
