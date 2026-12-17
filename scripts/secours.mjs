// Usage : npm run secours -- 2
// Remet le dossier coiffeur/atelier à l'étape demandée. Le travail en cours est sauvegardé.
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { repartirDe } from './secours-lib.mjs'

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

try {
  const { etape, sauvegarde } = repartirDe(process.argv[2], { racine })
  console.log(`\nC'est fait : l'atelier repart de l'étape « ${etape} ».`)
  console.log(`Votre travail précédent est sauvegardé dans :\n  ${path.relative(racine, sauvegarde)}`)
  console.log(`\nRelancez l'application avec : npm run coiffeur\n`)
} catch (erreur) {
  console.error(`\n${erreur.message}\n`)
  if (['EBUSY', 'EPERM'].includes(erreur.code)) {
    console.error("Un fichier est utilisé. Arrêtez l'application (Ctrl + C dans la fenêtre où elle tourne), puis recommencez.\n")
  }
  process.exit(1)
}
