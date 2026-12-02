# Email Brevo – « 2 places pour le prochain match du MHSC » (Baby Éveil)

Adaptation en email de l'affiche « Cadeau aux familles » : Baby Éveil offre
2 places pour MHSC – FC Nantes (Ligue 2, 14e journée), vendredi 4 décembre à
20h au Stade de la Mosson, dans la limite de 5 familles.

Même charte et même construction fluide que les emails précédents : fond crème
#fdf6ee, orange #e2702b, vert #6fae4e, polices Poppins / Fredoka, colonnes qui
s'empilent sur mobile sans media queries. Les billets et le logo MHSC sont
repris de l'affiche sous forme d'image.

## Fichiers

- `email.html` : l'email. Logo et photo d'Astrid sont hébergés sur le site.
- `images/billets-mhsc.png` : l'image des billets, **à héberger** (médiathèque
  WordPress du site ou bibliothèque d'images Brevo), puis remplacer
  `src="images/billets-mhsc.png"` dans le HTML par l'URL obtenue. Sans cela,
  le texte alternatif s'affiche à la place.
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
