// Liens WhatsApp avec un message déjà écrit. Il suffit d'appuyer sur « Envoyer ».

// Numéro au format international sans « + » : 01 97 12 34 56 → 2290197123456 (229 = Bénin, 228 = Togo)
export function versInternational(telephone, indicatif = '229') {
  let chiffres = telephone.replace(/\D/g, '')
  if (chiffres.startsWith('00')) chiffres = chiffres.slice(2)
  if (telephone.trim().startsWith('+') || telephone.trim().startsWith('00')) return chiffres
  return indicatif + chiffres
}

export function lienWhatsApp(telephone, message, indicatif) {
  return `https://wa.me/${versInternational(telephone, indicatif)}?text=${encodeURIComponent(message)}`
}

// Sans destinataire : WhatsApp demande à qui envoyer (par exemple au groupe de la tontine).
export function lienPartage(message) {
  return `https://wa.me/?text=${encodeURIComponent(message)}`
}
