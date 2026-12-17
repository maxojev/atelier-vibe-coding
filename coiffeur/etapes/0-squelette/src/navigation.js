// Navigation par l'adresse (#services, #rendez-vous…) : le bouton « retour » du téléphone revient à l'écran précédent
// au lieu de fermer l'appli.
import { useEffect, useState } from 'react'

export function useEcran(ecrans, defaut) {
  const lireEcran = () => {
    // « #rendez-vous/2 » : l'écran est « rendez-vous », la suite appartient à l'écran (son étape).
    const nom = window.location.hash.slice(1).split('/')[0]
    return ecrans.includes(nom) ? nom : defaut
  }
  const [ecran, setEcran] = useState(lireEcran)

  useEffect(() => {
    const surRetour = () => setEcran(lireEcran())
    window.addEventListener('popstate', surRetour)
    return () => window.removeEventListener('popstate', surRetour)
  })

  // Nouvel écran : en haut de la page, et le titre reçoit le focus (annoncé par les lecteurs d'écran).
  useEffect(() => {
    window.scrollTo(0, 0)
    const titre = document.querySelector('main h1')
    if (titre) {
      titre.setAttribute('tabindex', '-1')
      titre.focus({ preventScroll: true })
    }
  }, [ecran])

  function allerA(nom) {
    if (nom === ecran) return
    window.history.pushState(null, '', `#${nom}`)
    setEcran(nom)
  }

  return [ecran, allerA]
}
