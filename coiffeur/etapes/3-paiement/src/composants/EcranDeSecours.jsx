// Si une erreur imprévue survient, on affiche une issue au lieu d'un écran blanc.
import { Component } from 'react'
import { CLE_STOCKAGE } from '../stockage.js'

export default class EcranDeSecours extends Component {
  state = { erreur: null }

  static getDerivedStateFromError(erreur) {
    return { erreur }
  }

  repartir = () => {
    if (!window.confirm("Effacer les rendez-vous enregistrés sur ce téléphone et repartir des exemples ?")) return
    try {
      localStorage.removeItem(CLE_STOCKAGE)
    } catch {
      // Stockage indisponible : le rechargement suffira.
    }
    window.location.reload()
  }

  render() {
    if (!this.state.erreur) return this.props.children
    return (
      <main className="mx-auto max-w-md px-5 pt-12">
        <h1 className="text-3xl font-bold">Un problème est survenu</h1>
        <p className="mt-3 text-discret">L'application n'a pas pu s'afficher. Essayez d'abord de recharger.</p>
        <div className="mt-6 flex flex-col gap-3">
          <button onClick={() => window.location.reload()} className="bouton-principal py-3">
            Recharger
          </button>
          <button onClick={this.repartir} className="bouton py-3">
            Repartir des données d'exemple
          </button>
        </div>
      </main>
    )
  }
}
