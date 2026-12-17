import fs from 'node:fs'
import path from 'node:path'

// Jamais copiés ni effacés : les dépendances, les versions compilées, et les réglages de Claude de l'atelier.
const IGNORES = ['node_modules', 'dist', '.claude']

export function listerEtapes(racine) {
  const dossier = path.join(racine, 'coiffeur', 'etapes')
  return fs
    .readdirSync(dossier, { withFileTypes: true })
    .filter((entree) => entree.isDirectory())
    .map((entree) => entree.name)
    .sort((a, b) => parseInt(a) - parseInt(b))
}

// Remplace le contenu de coiffeur/atelier par une étape de secours.
// Le dossier atelier garde le même chemin (l'application Claude reste ouverte dessus) ;
// son ancien contenu est d'abord copié dans coiffeur/sauvegardes/.
export function repartirDe(numero, { racine }) {
  const etapes = listerEtapes(racine)
  const liste = etapes.map((nom) => `  ${nom}`).join('\n')

  if (numero === undefined || numero === '') {
    throw new Error(`Indiquez le numéro de l'étape, par exemple : npm run secours -- 2\nÉtapes disponibles :\n${liste}`)
  }
  const etape = etapes.find((nom) => parseInt(nom) === Number(numero))
  if (!etape) {
    throw new Error(`L'étape ${numero} n'existe pas. Étapes disponibles :\n${liste}`)
  }

  const source = path.join(racine, 'coiffeur', 'etapes', etape)
  const atelier = path.join(racine, 'coiffeur', 'atelier')
  const horodatage = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19)
  const sauvegarde = path.join(racine, 'coiffeur', 'sauvegardes', `atelier-${horodatage}`)

  const garder = (chemin) => !IGNORES.includes(path.basename(chemin))
  fs.cpSync(atelier, sauvegarde, { recursive: true, filter: garder })

  for (const nom of fs.readdirSync(atelier)) {
    if (IGNORES.includes(nom)) continue
    fs.rmSync(path.join(atelier, nom), { recursive: true, force: true })
  }
  fs.cpSync(source, atelier, { recursive: true, filter: garder })

  const fichierPaquet = path.join(atelier, 'package.json')
  const paquet = JSON.parse(fs.readFileSync(fichierPaquet, 'utf8'))
  paquet.name = 'coiffeur-atelier'
  fs.writeFileSync(fichierPaquet, JSON.stringify(paquet, null, 2) + '\n')

  const fichierStockage = path.join(atelier, 'src', 'stockage.js')
  if (fs.existsSync(fichierStockage)) {
    const texte = fs.readFileSync(fichierStockage, 'utf8')
    fs.writeFileSync(fichierStockage, texte.replace(/'coiffeur-etape-\d+'/, "'coiffeur-atelier'"))
  }

  return { etape, sauvegarde }
}
