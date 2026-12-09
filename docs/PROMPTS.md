# Mes prompts (méthode RCTCF : Rôle, Contexte, Tâche, Contraintes, Format)

## P0 — Contexte du projet (à coller au début de chaque conversation)

```
Tu es un développeur full-stack expérimenté et un formateur bienveillant.
Je suis étudiant·e en M2 « Manager en ingénierie informatique — Smart &
Green Building » et je débute en développement web.

Projet : mon portfolio personnel, que je garderai après mes études.
Stack imposée :
- frontend/ : React 19 + Vite, React Router (package "react-router")
- backend/  : Node.js 22 + Express 5, ES modules ("type": "module")
- contenu : backend/data/*.json (pas de base de données)
- GitHub + déploiement Vercel (2 projets : frontend et backend)

Règles pour tes réponses :
- code simple, commenté en français, noms de variables en français
- donne le chemin du fichier et le fichier complet
- explique en 3 à 5 phrases ce que fait le code
- propose la solution la plus simple pour un débutant
```

## P5 — Routes Express
```
[P0] Crée le Router de contenu + un fichier tests.http pour tester chaque route.
```

## P6 — Hook useApi
```
[P0] Écris useApi(chemin) qui renvoie { data, loading, error }, puis montre son usage.
```

## Débogage (les 5 informations)
```
[P0] J'ai une erreur.
1. Ce que je fais : …
2. Ce que j'attends : …
3. Ce qui se passe : …
4. Message exact (console / terminal) : …
5. Fichier concerné : [coller le code]
Explique la cause avant de proposer la correction, et ne change que le nécessaire.
```

## P8 — Ajouter une fonctionnalité sans tout casser
```
[P0] Je veux afficher une image en haut de chaque carte projet. Voici mon composant :
[ProjetCard.jsx] et un projet de mon JSON : [objet]. Indique le champ à ajouter, où
placer l'image, les seules lignes qui changent, et les attributs utiles (alt, width,
height, loading).
```

## P9 — Recherche dans les projets
```
[P0] Dans ma page Projets (code ci-dessous), ajoute un champ de recherche contrôlé qui
filtre par titre, résumé, tags et technos, sans tenir compte des majuscules, combiné au
filtre par tag. Message si aucun résultat. [Projets.jsx]
```

## P10 — Mode sombre
```
[P0] Ajoute un bouton clair / sombre dans ma Navbar. Mon CSS utilise des variables dans
:root ; le thème s'applique avec data-theme sur <html> ; choix mémorisé dans localStorage ;
au premier chargement, suivre le système. Hook useTheme + composant BoutonTheme. [index.css]
```

## P11 — Plan de déploiement
```
[P0] Mon dépôt GitHub contient frontend/ et backend/. Donne-moi une checklist pas à pas
pour déployer les deux sur Vercel (2 projets, Root Directory), avec les variables
d'environnement de chacun.
```

## P12 — Erreur de déploiement
```
[P0] Mon site déployé n'affiche pas les projets. Erreur de la console : [coller].
En local tout marche. Donne les 3 causes les plus probables et comment vérifier chacune.
```

## P13 — Revue qualité
```
[P0] Fais une revue de ce composant : lisibilité, accessibilité (labels, contrastes,
clavier), responsive, bonnes pratiques React. Classe par priorité. [coller]
```

## P14 — README
```
[P0] Rédige le README de mon dépôt pour un recruteur : présentation en 2 phrases, lien du
site, stack, fonctionnalités, lancer en local, structure, auteur.
```

> Règles d'or : jamais de secret dans un prompt · petites étapes · comprendre avant de committer · tester · vérifier les versions.
