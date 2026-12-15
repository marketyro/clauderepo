# Banderoles de clôture et portillons – Baby Éveil

Six fichiers prêts à imprimer, générés aux dimensions réelles demandées,
dans l'univers graphique Baby Éveil (fond crème, orange, vert, Poppins /
Fredoka), avec la photo du bébé utilisée sur le site et le QR code fourni.

## Fichiers (dossier `sortie/`)

| Crèche                   | Support   | Dimensions   | Fichier |
|--------------------------|-----------|--------------|---------|
| Montpellier Près d'Arènes | Clôture   | 380 × 130 cm | `Baby-Eveil_pres-d-arenes-cloture_380x130cm.pdf` |
| Saint-Clément-de-Rivière | Clôture   | 320 × 100 cm | `Baby-Eveil_saint-clement-cloture_320x100cm.pdf` |
| Saint-Gély-du-Fesc       | Clôture   | 220 × 120 cm | `Baby-Eveil_saint-gely-cloture_220x120cm.pdf` |
| Saint-Gély-du-Fesc       | Portillon | 90 × 160 cm  | `Baby-Eveil_saint-gely-portillon_90x160cm.pdf` |
| Grabels                  | Clôture   | 300 × 120 cm | `Baby-Eveil_grabels-cloture_300x120cm.pdf` |
| Grabels                  | Portillon | 90 × 130 cm  | `Baby-Eveil_grabels-portillon_90x130cm.pdf` |

Les aperçus PNG correspondants sont dans `apercus/`.

## Caractéristiques techniques

- **PDF à l'échelle 1:1** (taille réelle), une page par fichier. Textes et
  formes vectoriels, polices Poppins et Fredoka intégrées.
- **Fond perdu** : aucun fond perdu ajouté. Le fond est uni (crème #fdf6ee)
  avec des formes décoratives qui sortent du cadre : l'imprimeur peut
  prolonger le fond sur 2 à 5 cm sans difficulté si son gabarit l'exige.
- **Zone de sécurité / œillets** : tout le contenu utile est à au moins
  6 à 9 cm des bords (selon le format), ce qui laisse la place aux ourlets
  et aux œillets.
- **Images** : logo (PNG 2880 px), photo (JPG 1260 px), QR code (PNG 4920 px,
  net). Résolution finale de 25 à 45 dpi à taille réelle, la norme pour
  une bâche PVC vue à plus de 2 m. Si l'imprimeur demande une photo plus
  définie, remplacer `assets/photo-bebe.jpg` par un fichier plus grand.
- **Couleurs** : RVB. L'imprimeur convertit en CMJN sur son profil ; demander
  un bon à tirer si la teinte orange / verte doit être fidèle à la charte.

## Régénérer après modification

```bash
cd print/banderoles-clotures
node build.js            # tous les formats
node build.js grabels    # seulement ceux dont le nom contient « grabels »
```

Textes, dimensions et noms de crèches se changent en tête de `build.js`
(tableau `BANDEROLES`). Nécessite Node et Playwright (Chromium) ; les polices
sont chargées depuis Google Fonts au moment de la génération.

## Variante sans photo

Même message, sans la photo : le QR code, le numéro de téléphone et le site sont agrandis.
Fichiers dans `sortie-sans-photo/` (PDF taille réelle) et aperçus dans `apercus-sans-photo/`, suffixe `_sans-photo`.

```bash
node build.js --sans-photo
```
