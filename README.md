# DermaOrient — version frontend seule

Ce dépôt contient uniquement l’interface React/Vite de DermaOrient. Il n’inclut pas le backend Python, ne requiert aucune clé API et ne contacte aucun service d’IA.

Le bouton de démonstration affiche une réponse fixe directement dans le navigateur. Ce résultat est simulé et ne décrit ni n’analyse la photo ou le texte saisis. Il ne doit pas être utilisé pour prendre une décision de santé.

## Lancer le projet

Prérequis : Node.js LTS et npm.

```bash
npm install
npm run dev
```

Pour créer une version de production :

```bash
npm run build
npm run preview
```
