# Bannières LinkedIn — écoles KLF

Une bannière par école (Annecy, Bordeaux, Lyon, Montpellier, Toulouse), au format page entreprise LinkedIn :

| Fichier | Format | Taille |
|---|---|---|
| `output/klf-<ville>_linkedin-page-entreprise.png` | Page entreprise / école | 4200×700 (taille recommandée par LinkedIn pour les pages) |

Contenu : photo de la ville + logo blanc de l'école + couleurs de sa charte + logo KLF blanc (en haut à gauche).
Photos, logos et couleurs proviennent de klf.fr.

## Modifier et régénérer

1. Changer les textes, couleurs ou photos dans `config.json` (les photos vont dans `photos/`, les logos dans `logos/`).
2. Lancer `node render.js` (Playwright requis).
