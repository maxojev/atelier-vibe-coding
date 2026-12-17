// Reporter les modifications d'une étape dans les étapes suivantes, sans écraser ce qu'elles ont de propre.
// Principe : fusion à trois versions (git merge-file). On prend la différence entre l'étape source
// AVANT (dernier commit) et APRÈS (fichiers actuels), et on l'applique à chaque étape suivante.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { listerEtapes } from './secours-lib.mjs'

const git = (racine, args) => execFileSync('git', args, { cwd: racine, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })

// Les fichiers de l'étape modifiés depuis le dernier commit (ajoutés, modifiés ou supprimés).
export function fichiersModifies(racine, dossier) {
  const sortie = git(racine, ['status', '--porcelain', '--untracked-files=all', '--', dossier])
  return sortie
    .split('\n')
    .filter(Boolean)
    .map((ligne) => ({ etat: ligne.slice(0, 2).trim(), chemin: ligne.slice(3) }))
    .filter(({ chemin }) => !chemin.includes('node_modules/') && !chemin.includes('/dist/'))
    .map(({ etat, chemin }) => ({ supprime: etat === 'D', relatif: path.relative(dossier, chemin) }))
}

function versionAvant(racine, chemin) {
  try {
    return git(racine, ['show', `HEAD:${chemin.split(path.sep).join('/')}`])
  } catch {
    return null // fichier nouveau
  }
}

// Applique à `cible` la différence avant → apres. Renvoie { contenu, conflits }.
export function fusionner(cible, avant, apres) {
  const dossier = fs.mkdtempSync(path.join(os.tmpdir(), 'propager-'))
  const fichier = (nom, texte) => {
    const p = path.join(dossier, nom)
    fs.writeFileSync(p, texte)
    return p
  }
  const args = ['merge-file', '-p', '-L', 'étape suivante', '-L', 'avant', '-L', 'après',
    fichier('cible', cible), fichier('avant', avant), fichier('apres', apres)]
  try {
    return { contenu: execFileSync('git', args, { encoding: 'utf8' }), conflits: 0 }
  } catch (erreur) {
    if (typeof erreur.status === 'number' && erreur.status > 0 && erreur.stdout) {
      return { contenu: erreur.stdout, conflits: erreur.status }
    }
    throw erreur
  } finally {
    fs.rmSync(dossier, { recursive: true, force: true })
  }
}

// Propage l'étape `numero` vers les étapes suivantes (et vers l'atelier si c'est l'étape 0).
// Renvoie la liste des actions : { fichier, cible, action: 'copié' | 'fusionné' | 'conflit' | 'à supprimer ?' | 'inchangé' }.
export function propager(numero, { racine }) {
  const etapes = listerEtapes(racine)
  const source = etapes.find((nom) => parseInt(nom) === Number(numero))
  if (!source) {
    throw new Error(`L'étape ${numero} n'existe pas. Étapes : ${etapes.join(', ')}`)
  }
  const relatifEtape = (nom) => path.join('coiffeur', 'etapes', nom)
  const cibles = etapes.filter((nom) => parseInt(nom) > parseInt(source)).map(relatifEtape)
  if (parseInt(source) === 0) cibles.push(path.join('coiffeur', 'atelier'))

  const dossierSource = relatifEtape(source)
  const modifies = fichiersModifies(racine, dossierSource)
  if (modifies.length === 0) {
    throw new Error(`Aucune modification dans ${dossierSource} depuis le dernier commit : rien à propager.`)
  }

  const actions = []
  for (const { supprime, relatif } of modifies) {
    const avant = versionAvant(racine, path.join(dossierSource, relatif))
    for (const cible of cibles) {
      const cheminCible = path.join(racine, cible, relatif)
      const existe = fs.existsSync(cheminCible)
      const note = (action) => actions.push({ fichier: relatif, cible, action })

      if (supprime) {
        note(existe ? 'à supprimer ?' : 'inchangé')
        continue
      }
      const apres = fs.readFileSync(path.join(racine, dossierSource, relatif), 'utf8')
      if (!existe) {
        // Nouveau fichier : on le copie seulement s'il n'existait pas non plus avant dans la source.
        if (avant === null) {
          fs.mkdirSync(path.dirname(cheminCible), { recursive: true })
          fs.writeFileSync(cheminCible, apres)
          note('copié')
        } else {
          note('inchangé')
        }
        continue
      }
      const actuel = fs.readFileSync(cheminCible, 'utf8')
      if (avant === null) {
        note(actuel === apres ? 'inchangé' : 'conflit')
        continue
      }
      const { contenu, conflits } = fusionner(actuel, avant, apres)
      if (contenu !== actuel) fs.writeFileSync(cheminCible, contenu)
      note(conflits > 0 ? 'conflit' : contenu === actuel ? 'inchangé' : 'fusionné')
    }
  }
  return actions
}
