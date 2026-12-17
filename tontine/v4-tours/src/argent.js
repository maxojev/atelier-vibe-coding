// Affiche un montant en francs CFA : 12500 → "12 500 FCFA"
// Les espaces sont insécables (\u00a0) : le montant n'est jamais coupé en fin de ligne.
export function formatFCFA(montant) {
  const arrondi = Math.round(montant)
  const avecEspaces = String(arrondi).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0')
  return `${avecEspaces}\u00a0FCFA`
}
