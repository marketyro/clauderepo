# Newsletter : nouveau partenariat Le P'tit Club

Email Brevo pour les familles Baby Éveil : -10 % sur l'abonnement au P'tit Club Montpellier (gym éveil et multisports, 3 sites).

- `email.html` : à coller dans Brevo (éditeur HTML). Mise en page fluide, sans media queries, lisible dans l'app Gmail.
- `apercu-desktop.png`, `apercu-mobile.png` : aperçus (le mobile simule Gmail, sans la feuille de style).

## Images hébergées sur le site (téléversées, vérifiées)

Les images de la version d'origine étaient intégrées en base64 : Gmail et Outlook ne les affichent pas, d'où ces fichiers à héberger.
Les fichiers sources sont gardés dans `images-a-televerser/` ; ils sont en ligne aux adresses ci-dessous :

| Fichier (dossier `images-a-televerser/`) | URL attendue dans l'email |
|---|---|
| `ptit-club-logo.png` | https://crechebabyeveil.fr/wp-content/uploads/2026/12/ptit-club-logo.png |
| `ptit-club-photos.jpg` | https://crechebabyeveil.fr/wp-content/uploads/2026/12/ptit-club-photos.jpg |


## À compléter

- Date de fin de l'offre : `[date à compléter]` dans le bloc « Avantage familles ».

Tags Brevo utilisés : `{{ mirror }}` et `{{ unsubscribe }}`.
Liens vers leptitclub.fr avec `utm_source=babyeveil&utm_medium=newsletter&utm_campaign=partenariat-babyeveil`.

Objet proposé : « Nouveau partenaire : -10 % au P'tit Club 🤸 »
Préheader : « -10 % sur l'abonnement au P'tit Club pour les familles Baby Éveil : gym éveil et multisports sur 3 sites à Montpellier. »
