// Usage : npm run etape -- 3
// Lance directement une étape du Coiffeur (utile pour la démonstration), visible aussi sur le téléphone.
import { spawn } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { listerEtapes } from './secours-lib.mjs'

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const numero = process.argv[2]
const etapes = listerEtapes(racine)
const etape = etapes.find((nom) => parseInt(nom) === Number(numero))

if (numero === undefined || !etape) {
  console.error(`\nIndiquez une étape, par exemple : npm run etape -- 3\nÉtapes disponibles : ${etapes.join(', ')}\n`)
  process.exit(1)
}

const espace = `coiffeur-etape-${parseInt(etape)}`
const enfant = spawn('npm', ['run', 'dev', '-w', espace, '--', '--host', ...process.argv.slice(3)], {
  cwd: racine,
  stdio: 'inherit',
  shell: process.platform === 'win32',
})
enfant.on('exit', (code) => process.exit(code ?? 0))
