# DermaOrient — version frontend seule

Ce dépôt contient uniquement l’interface React/Vite de DermaOrient. Il n’inclut pas le backend Python, ne requiert aucune clé API et ne contacte aucun service d’IA.

Le formulaire recueille la date approximative d’apparition, la zone concernée, les symptômes ressentis, l’évolution, l’aspect visible, les épisodes précédents, les soins essayés et une note facultative. Les réponses restent en mémoire dans l’onglet et apparaissent dans le récapitulatif de démonstration ; elles ne sont pas envoyées à un backend ni à un service d’IA. Le bouton affiche une réponse fixe directement dans le navigateur : elle est simulée et ne décrit ni n’analyse la photo ou les réponses. Ne l’utilisez pas pour prendre une décision de santé.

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
