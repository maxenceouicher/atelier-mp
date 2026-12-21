# Atelier MP* · V3

## Publication unique depuis le navigateur

1. Crée un dépôt public sur GitHub, par exemple atelier-mp. Le contenu du site et les corrigés seront publics. N’ajoute jamais de bilan personnel au dépôt.
2. Décompresse l’archive. Dans « Upload files », glisse ensemble les fichiers et le dossier python à la racine du dépôt. Vérifie que index.html est directement à la racine et valide avec « Commit changes ».
3. Dans Settings → Pages → Build and deployment, choisis « Deploy from a branch », puis main et / (root). Clique sur Save. Une fois la publication terminée, ouvre « Visit site » et ajoute cette adresse aux favoris.

## Mises à jour

Modifie les fichiers directement sur GitHub ou fais publier les changements par une personne ou un outil autorisé sur le dépôt. Chaque modification enregistrée sur main déclenche une publication. Après le déploiement, actualise le même favori. Garde le nom du dépôt et le compte inchangés.

## Progression

Sur l’accueil de la V2, exporte le bilan JSON. Sur l’accueil du site publié, utilise « Importer un bilan V2 ou V3 ». Cette opération remplace la progression du navigateur après confirmation. La sauvegarde reste locale au navigateur et à l’adresse du site. Exporte régulièrement un bilan, notamment avant de changer d’appareil ou de vider les données du navigateur. N’exécute que du code de confiance.

## Fonctionnement

Les énoncés HTML reformulés, indications, tests et corrigés sont dans bank.js. L’interface se trouve dans index.html. engine.js pilote worker.js avec Pyodide 0.27.7 inclus dans python/. Le premier lancement de Python charge environ 13 Mo. L’exécution personnelle est limitée à 5 secondes et chaque test à 2 secondes, hors chargement. Chaque lancement crée un nouveau Worker et chaque test dispose de son propre dictionnaire Python. Les modules système et les bibliothèques externes de ton Mac ne sont pas disponibles. Le site doit être servi par HTTP ou HTTPS, un double-clic sur index.html ne suffit pas.

Les licences incluses sont dans python/. Sources du moteur : https://github.com/pyodide/pyodide/tree/0.27.7 et https://github.com/python/cpython/tree/3.12
