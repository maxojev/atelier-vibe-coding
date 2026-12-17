// Paiement SIMULÉ : aucun argent ne circule. Brancher un vrai paiement mobile (MTN MoMo, Moov Money)
// demande un compte chez un agrégateur de paiement : c'est pour la version 2.

export const OPERATEURS = ['MTN MoMo', 'Moov Money']

// L'acompte : 30 % du prix, arrondi aux 500 FCFA au-dessus.
export function montantAcompte(prix) {
  return Math.ceil((prix * 0.3) / 500) * 500
}

// Imite l'attente d'une validation sur le téléphone du client, puis renvoie un reçu.
export function simulerPaiement({ operateur, numero, montant, attente = 2000 }) {
  return new Promise((resoudre, refuser) => {
    if (numero.replace(/\D/g, '').length < 8) {
      return refuser(new Error('Le numéro Mobile Money semble incomplet.'))
    }
    setTimeout(() => {
      resoudre({
        operateur,
        montant,
        reference: `SIM-${Date.now().toString(36).toUpperCase()}`,
        payeLe: new Date().toISOString(),
      })
    }, attente)
  })
}
