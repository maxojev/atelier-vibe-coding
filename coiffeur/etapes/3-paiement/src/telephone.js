// Numéros de téléphone avec indicatif pays, pour éviter les erreurs de saisie.
// Un numéro complet s'écrit "+229 01 97 12 34 56".

export const PAYS = [
  { indicatif: '229', nom: 'Bénin', au: 'au', chiffres: 10, exemple: '01 97 12 34 56' },
  { indicatif: '228', nom: 'Togo', au: 'au', chiffres: 8, exemple: '90 12 34 56' },
  { indicatif: '226', nom: 'Burkina Faso', au: 'au', chiffres: 8, exemple: '70 12 34 56' },
  { indicatif: '227', nom: 'Niger', au: 'au', chiffres: 8, exemple: '90 12 34 56' },
  { indicatif: '225', nom: "Côte d'Ivoire", au: 'en', chiffres: 10, exemple: '07 12 34 56 78' },
  { indicatif: '234', nom: 'Nigeria', au: 'au', chiffres: 10, exemple: '803 123 4567' },
  { indicatif: '233', nom: 'Ghana', au: 'au', chiffres: 9, exemple: '24 123 4567' },
  { indicatif: '33', nom: 'France', au: 'en', chiffres: 9, exemple: '6 12 34 56 78' },
]

export const paysDe = (indicatif) => PAYS.find((p) => p.indicatif === indicatif) ?? PAYS[0]

export function assemblerTelephone(indicatif, local) {
  return `+${indicatif} ${local.trim()}`
}

export function separerTelephone(complet) {
  const texte = (complet ?? '').trim()
  const pays = PAYS.find((p) => texte.startsWith(`+${p.indicatif}`))
  if (!pays) return { indicatif: PAYS[0].indicatif, local: texte }
  return { indicatif: pays.indicatif, local: texte.slice(pays.indicatif.length + 1).trim() }
}

export function verifierTelephone(complet) {
  const { indicatif, local } = separerTelephone(complet)
  const chiffres = local.replace(/\D/g, '')
  if (chiffres.length === 0) return 'Indiquez un numéro de téléphone.'
  const pays = paysDe(indicatif)
  if (chiffres.length !== pays.chiffres) {
    return `Un numéro ${pays.au} ${pays.nom} compte ${pays.chiffres} chiffres (ex. ${pays.exemple}).`
  }
  return null
}
