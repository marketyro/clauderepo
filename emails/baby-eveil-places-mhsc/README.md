# Email Brevo – « 2 places pour le prochain match du MHSC » (Baby Éveil)

Adaptation en email de l'affiche « Cadeau aux familles » : Baby Éveil offre
2 places pour MHSC – FC Nantes (Ligue 2, 14e journée), vendredi 4 décembre à
20h au Stade de la Mosson, dans la limite de 5 familles.

Même charte et même construction fluide que les emails précédents : fond crème
#fdf6ee, orange #e2702b, vert #6fae4e, polices Poppins / Fredoka, colonnes qui
s'empilent sur mobile sans media queries. Le logo MHSC de l'affiche n'est pas
repris (pas d'image hébergée) ; le billet est dessiné en HTML.

## Fichiers

- `email.html` : l'email. Toutes les images (logo, photo d'Astrid) sont
  hébergées sur crechebabyeveil.fr : rien à importer dans Brevo.
- `apercu-desktop.png` / `apercu-mobile.png` : rendus de contrôle sans CSS.

## Intégration dans Brevo

Campagnes > Modèles > Nouveau modèle > Coder en HTML > coller le contenu de
`email.html` > Enregistrer > envoyer un test. Balises `{{ mirror }}` et
`{{ unsubscribe }}` déjà en place.

## Objet et pré-header

Objet : « Cadeau : 2 places pour MHSC – FC Nantes ce vendredi »
Pré-header (dans le HTML) : « Baby Éveil offre 2 places à 5 familles pour
MHSC – FC Nantes, vendredi 4 décembre à 20h. Les premières familles à
contacter Astrid sont retenues ! »

Le bouton « Je contacte Astrid » ouvre un email pré-rempli à
astrid@crechebabyeveil.fr avec l'objet « Places MHSC – FC Nantes ».
