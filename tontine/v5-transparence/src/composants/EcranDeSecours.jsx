// Si une erreur imprévue survient, on affiche une issue au lieu d'un écran blanc.
import { Component } from 'react'
import { CLE_STOCKAGE, ecrire, lire } from '../stockage.js'

export default class EcranDeSecours extends Component {
  state = { erreur: null }

  static getDerivedStateFromError(erreur) {
    return { erreur }
  }

  repartir = () => {
    if (!window.confirm("Mettre le carnet actuel de côté et repartir de l'exemple ?")) return
    ecrire(`${CLE_STOCKAGE}-abimee`, lire(CLE_STOCKAGE, null))
    localStorage.removeItem(CLE_STOCKAGE)
    window.location.reload()
  }

  render() {
    if (!this.state.erreur) return this.props.children
    return (
      <main className="mx-auto max-w-2xl px-4 pt-12">
        <h1 className="text-3xl font-semibold">Un problème est survenu</h1>
        <p className="mt-3 text-crayon">Le carnet n'a pas pu s'afficher. Essayez d'abord de recharger.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button onClick={() => window.location.reload()} className="bouton-encre">
            Recharger
          </button>
          <button onClick={this.repartir} className="bouton-trait">
            Repartir de l'exemple
          </button>
        </div>
      </main>
    )
  }
}
