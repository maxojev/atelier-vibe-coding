import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { listerEtapes, repartirDe } from './secours-lib.mjs'

function fauxDepot() {
  const racine = fs.mkdtempSync(path.join(os.tmpdir(), 'secours-'))
  const etape = (nom, numero) => {
    const dossier = path.join(racine, 'coiffeur', 'etapes', nom)
    fs.mkdirSync(path.join(dossier, 'src'), { recursive: true })
    fs.mkdirSync(path.join(dossier, 'node_modules'), { recursive: true })
    fs.writeFileSync(path.join(dossier, 'package.json'), JSON.stringify({ name: `coiffeur-etape-${numero}` }))
    fs.writeFileSync(path.join(dossier, 'src', 'stockage.js'), `export const CLE_STOCKAGE = 'coiffeur-etape-${numero}'\n`)
  }
  etape('0-squelette', 0)
  etape('2-agenda', 2)
  const atelier = path.join(racine, 'coiffeur', 'atelier')
  fs.mkdirSync(atelier, { recursive: true })
  fs.writeFileSync(path.join(atelier, 'travail.txt'), 'travail du groupe')
  fs.mkdirSync(path.join(atelier, '.claude'))
  fs.writeFileSync(path.join(atelier, '.claude', 'launch.json'), '{}')
  return racine
}

test('listerEtapes renvoie les étapes dans l’ordre', () => {
  const racine = fauxDepot()
  assert.deepEqual(listerEtapes(racine), ['0-squelette', '2-agenda'])
})

test('sans numéro : erreur qui liste les étapes', () => {
  const racine = fauxDepot()
  assert.throws(() => repartirDe(undefined, { racine }), /0-squelette.*2-agenda/s)
})

test('étape inexistante : erreur, atelier intact', () => {
  const racine = fauxDepot()
  assert.throws(() => repartirDe('7', { racine }), /n'existe pas/)
  assert.ok(fs.existsSync(path.join(racine, 'coiffeur', 'atelier', 'travail.txt')))
})

test('cas normal : ancien atelier sauvegardé, nouvel atelier prêt', () => {
  const racine = fauxDepot()
  const { sauvegarde } = repartirDe('2', { racine })
  const atelier = path.join(racine, 'coiffeur', 'atelier')

  assert.equal(fs.readFileSync(path.join(sauvegarde, 'travail.txt'), 'utf8'), 'travail du groupe')
  assert.ok(!fs.existsSync(path.join(atelier, 'travail.txt')))
  assert.ok(!fs.existsSync(path.join(atelier, 'node_modules')))
  assert.equal(JSON.parse(fs.readFileSync(path.join(atelier, 'package.json'), 'utf8')).name, 'coiffeur-atelier')
  assert.match(fs.readFileSync(path.join(atelier, 'src', 'stockage.js'), 'utf8'), /'coiffeur-atelier'/)
  assert.ok(fs.existsSync(path.join(atelier, '.claude', 'launch.json')), 'les réglages de Claude restent')
})
