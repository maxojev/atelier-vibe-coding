// Affiche un montant en francs CFA : 12500 → "12 500 FCFA"
export function formatFCFA(montant) {
  const arrondi = Math.round(montant)
  const avecEspaces = String(arrondi).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
  return `${avecEspaces} FCFA`
}
