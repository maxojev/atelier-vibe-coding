import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { propager, fusionner } from './propager-lib.mjs'

// Un petit dépôt avec deux étapes : la 2 a sa propre logique (l'agenda) en plus de la 1.
function fauxDepot() {
  const racine = fs.mkdtempSync(path.join(os.tmpdir(), 'propager-test-'))
  const ecrire = (relatif, texte) => {
    fs.mkdirSync(path.dirname(path.join(racine, relatif)), { recursive: true })
    fs.writeFileSync(path.join(racine, relatif), texte)
  }
  const page1 = "titre = 'Réserver'\ncouleur = 'noir'\n\n// commun\nservices = 6\n"
  ecrire('coiffeur/etapes/1-reservation/page.js', page1)
  ecrire('coiffeur/etapes/2-agenda/page.js', page1 + "\nagenda = 'logique propre à l’étape 2'\n")
  ecrire('coiffeur/etapes/1-reservation/stockage.js', "CLE = 'coiffeur-etape-1'\n\n// lecture\nversion = 1\n")
  ecrire('coiffeur/etapes/2-agenda/stockage.js', "CLE = 'coiffeur-etape-2'\n\n// lecture\nversion = 1\n")
  const g = (...args) => execFileSync('git', args, { cwd: racine })
  g('init', '-q')
  g('-c', 'user.name=t', '-c', 'user.email=t@t', 'add', '-A')
  g('-c', 'user.name=t', '-c', 'user.email=t@t', 'commit', '-q', '-m', 'départ')
  return { racine, ecrire, lireFichier: (relatif) => fs.readFileSync(path.join(racine, relatif), 'utf8') }
}

test('une correction de la 1 arrive dans la 2 sans effacer sa logique propre', () => {
  const { racine, ecrire, lireFichier } = fauxDepot()
  ecrire('coiffeur/etapes/1-reservation/page.js', "titre = 'Réserver'\ncouleur = 'terre cuite'\n\n// commun\nservices = 6\n")
  const actions = propager('1', { racine })
  assert.deepEqual(actions, [{ fichier: 'page.js', cible: path.join('coiffeur', 'etapes', '2-agenda'), action: 'fusionné' }])
  assert.equal(lireFichier('coiffeur/etapes/2-agenda/page.js'), "titre = 'Réserver'\ncouleur = 'terre cuite'\n\n// commun\nservices = 6\n\nagenda = 'logique propre à l’étape 2'\n")
})

test('ce qui diffère volontairement (la clé de stockage) est conservé', () => {
  const { racine, ecrire, lireFichier } = fauxDepot()
  ecrire('coiffeur/etapes/1-reservation/stockage.js', "CLE = 'coiffeur-etape-1'\n\n// lecture\nversion = 2\n")
  propager('1', { racine })
  assert.equal(lireFichier('coiffeur/etapes/2-agenda/stockage.js'), "CLE = 'coiffeur-etape-2'\n\n// lecture\nversion = 2\n")
})

test('un nouveau fichier est copié dans les étapes suivantes', () => {
  const { racine, ecrire, lireFichier } = fauxDepot()
  ecrire('coiffeur/etapes/1-reservation/telephone.js', 'export const PAYS = []\n')
  propager('1', { racine })
  assert.equal(lireFichier('coiffeur/etapes/2-agenda/telephone.js'), 'export const PAYS = []\n')
})

test('si la 2 a changé la même ligne, on signale un conflit au lieu d’écraser', () => {
  const { racine, ecrire } = fauxDepot()
  ecrire('coiffeur/etapes/2-agenda/page.js', "titre = 'Agenda du salon'\ncouleur = 'noir'\n\n// commun\nservices = 6\n\nagenda = 'logique propre à l’étape 2'\n")
  execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', 'commit', '-qam', 'titre 2'], { cwd: racine })
  ecrire('coiffeur/etapes/1-reservation/page.js', "titre = 'Prendre rendez-vous'\ncouleur = 'noir'\n\n// commun\nservices = 6\n")
  const actions = propager('1', { racine })
  assert.equal(actions[0].action, 'conflit')
})

test("sans modification, propager l'explique", () => {
  const { racine } = fauxDepot()
  assert.throws(() => propager('1', { racine }), /rien à propager/)
})

test('fusionner applique seulement la différence', () => {
  const { contenu, conflits } = fusionner('a\nb\n\nx\n\nc propre\n', 'a\nb\n\nx\n', 'a\nB\n\nx\n')
  assert.equal(conflits, 0)
  assert.equal(contenu, 'a\nB\n\nx\n\nc propre\n')
})
