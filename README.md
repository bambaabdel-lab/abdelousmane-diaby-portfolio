# Portfolio — Abdel Diaby Ousmane

Site statique bilingue (français / anglais), sans outil de compilation : il se dépose tel quel sur Netlify.

## Photos de l'en-tête (déjà incluses)

Les trois images sont dans `assets/img/`, créées à partir de la photo en veste à carreaux :
- `photo-abdel-diaby.jpg` : grand portrait (accueil et À propos)
- `photo-abdel-diaby-rond.jpg` : photo ronde (en-tête, onglet du navigateur, signature des articles)
- `og-image.png` : image d'aperçu pour LinkedIn (1200 × 630)

Pour les changer, remplace ces fichiers en gardant exactement les mêmes noms.

## Structure

- `index.html`, `a-propos.html`, `parcours.html`, `publications.html`, `engagements.html`, `services.html`, `contact.html` : pages.
- `article.html` : modèle unique pour tous les articles (adresse `/publications/<slug>`).
- `assets/css/style.css`, `assets/js/site.js`, `assets/js/config.js` : style, logique, coordonnées.
- `content/articles/` : les articles (un fichier par langue) et `index.json`.
- `content/gallery.json` : galerie de photos (vide pour l'instant).
- `netlify.toml` : redirections et en-têtes. Aucun cache long, donc plus de problème de photo mémorisée.

## Ajouter un article (sans toucher aux pages)

1. Crée `content/articles/mon-slug.fr.md` et `content/articles/mon-slug.en.md`. Le slug n'utilise que des minuscules, des chiffres et des tirets. Format : `## Titre de section`, `- liste`, `**gras**`, `*italique*`, `[texte](https://lien)`.
2. Ajoute une entrée en tête de `content/articles/index.json` : `slug`, `category` (`business`, `finance`, `leadership`, `economy`, `digital`, `monday`, `other`), `date` (`"2026-11-17"`, `"2026-11"` ou `null`), `title` et `excerpt` en `fr` et `en`.
3. Redépose le dossier sur Netlify. L'article apparaît sur l'accueil et dans Publications.

Si la version anglaise manque, la version française s'affiche avec un avertissement.

## Partage sur LinkedIn

Chaque article propose : un bouton « Partager sur LinkedIn » (ouvre la fenêtre de partage avec le lien), un bouton pour copier un texte prêt à coller (titre, résumé, lien) et un bouton pour copier le lien.

La publication automatique n'est pas mise en place : elle exige une application développeur LinkedIn approuvée par LinkedIn et une autorisation d'accès à ton compte, à configurer côté serveur. Ce n'est pas faisable proprement dans un site statique.

## Formulaires : configuration et test

Les deux formulaires (suggestion de sujet sur Contact, demande dirigeants sur Services) utilisent Netlify Forms. Aucun identifiant n'est dans le code.

1. Redépose le site sur Netlify (glisser-déposer du dossier complet).
2. Netlify > ton site > Forms : vérifie que `suggestion-sujet` et `service-dirigeants` apparaissent.
3. Forms > Settings & notifications > Form notifications > Add notification > Email notification : saisis `ao.diaby@outlook.com` pour chacun des deux formulaires.
4. Teste chaque formulaire en ligne, puis vérifie la réception (courrier indésirable inclus).
5. Optionnel : active reCAPTCHA 2 dans les réglages Netlify Forms pour renforcer la protection. Un champ piège anti-robot est déjà en place.

Tant que ces étapes ne sont pas faites, l'envoi n'est pas confirmé comme fonctionnel. En local, les formulaires affichent un message d'erreur : c'est normal.

## Informations encore à fournir

- Dates de publication : renseignées d'après ton message du 17 novembre 2026 (article 2 : 13 novembre, article 1 : 14 novembre, article 3 : 16 novembre). À corriger dans `content/articles/index.json` si besoin.
- Lien du post LinkedIn d'origine de chaque article, si tu veux le mentionner.
- Article 3 (« Développement économique… ») : les chiffres japonais (99,7 % des entreprises, 70 % de l'emploi, 56 % de la valeur ajoutée selon le Livre blanc 2024 ; 45 284 entreprises centenaires selon Teikoku Databank en 2024) viennent de ton texte. Je n'ai pas pu les confirmer auprès des sources. Vérifie-les avant diffusion.
- Article 1 : le contexte (réaction à un extrait de l'entretien de M. Stan Zézé, PDG de Bloofield, au podcast d'Edith Brou en 2023) est repris de ta réponse.
- Article 2 : présenté comme lettre ouverte, avec le contexte de l'atelier ministériel sous le patronage du Premier Ministre.
- Période (dates, structure) de la mission de six mois en conseil en leadership et management. Elle figure dans Engagements, pas dans la chronologie, faute de dates.
- Dates des bourses (San-Pédro, ABE Initiative) et mois des certifications.
- Intitulés officiels à confirmer : bourse ABE Initiative et association Young Pro Mentor (traduction anglaise de la devise).
- Projet de recherche : renseigner `research` dans `assets/js/config.js`.
- Galerie : six photos sont déjà intégrées (`assets/img/gallery/`, déclarées dans `content/gallery.json`). Pour en ajouter, place le fichier dans ce dossier et ajoute une entrée (`src`, `alt` fr/en, `caption` facultatif). Pour en retirer une, supprime son entrée. Vérifie les textes alternatifs.
- Domaine définitif : l'image d'aperçu LinkedIn utilise `https://abdelportfolio1.netlify.app`. Si l'adresse change, mets à jour les balises `og:image` dans les pages.

## Test en local

Une page ouverte en double-clic ne suffit pas (chargement des articles). Lance `npx netlify dev` ou `npx serve` dans le dossier.
