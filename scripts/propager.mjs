// Usage : npm run propager -- 1
// Reporte dans les étapes suivantes ce qui a changé dans l'étape 1 depuis le dernier commit.
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { propager } from './propager-lib.mjs'

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const numero = process.argv[2]

if (numero === undefined) {
  console.error('\nIndiquez l’étape modifiée, par exemple : npm run propager -- 1\n')
  process.exit(1)
}

try {
  const actions = propager(numero, { racine })
  console.log('')
  for (const { fichier, cible, action } of actions) {
    console.log(`  ${action.padEnd(14)} ${path.join(cible, fichier)}`)
  }
  const conflits = actions.filter((a) => a.action === 'conflit')
  const suppressions = actions.filter((a) => a.action === 'à supprimer ?')
  console.log('')
  if (conflits.length > 0) {
    console.log(`${conflits.length} conflit(s) : cherchez les lignes <<<<<<< dans ces fichiers et choisissez quoi garder`)
    console.log('(ou demandez à Claude : /propager). La logique propre à chaque étape doit rester.\n')
  }
  if (suppressions.length > 0) {
    console.log('Des fichiers ont été supprimés dans l’étape source : supprimez-les à la main dans les étapes suivantes si besoin.\n')
  }
  console.log('Ensuite : npm test, lancez chaque étape (npm run etape -- N) et déroulez leurs fiches TESTS.md.\n')
  process.exit(conflits.length > 0 ? 2 : 0)
} catch (erreur) {
  console.error(`\n${erreur.message}\n`)
  process.exit(1)
}
