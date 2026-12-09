# Portfolio — Mandaw Toure Seck

Portfolio full-stack de Mandaw Toure Seck, chargé d'études électricité (EXE, appels d'offres, chiffrage), Master Smart & Green Building à l'ESIEE-IT.

**Site en ligne :** https://portfolio-sgb-eight.vercel.app (API : https://portfolio-sgb-api.vercel.app)

![Accueil du portfolio](docs/captures/accueil.png)

**Dossier de rendu (PDF) :** [docs/Dossier-Developpement-Web-Mandaw-Toure-Seck.pdf](docs/Dossier-Developpement-Web-Mandaw-Toure-Seck.pdf)

## Stack
- **Frontend** : React 19 + Vite + React Router
- **Backend** : Node.js + Express 5 (API JSON)
- **Contenu** : fichiers `backend/data/*.json` (pas de base de données)
- **Hébergement** : GitHub + Vercel (2 projets)

## Fonctionnalités
Projets filtrables · recherche · page détail · compétences · page À propos avec parcours · CV en PDF · mode sombre mémorisé.

## Captures
| Projets | Mode sombre | Mobile |
|---|---|---|
| ![Projets](docs/captures/projets.png) | ![Mode sombre](docs/captures/mode-sombre.png) | ![Mobile](docs/captures/mobile-projets.png) |

## Qualité (Lighthouse)
Mesuré sur le build de production, sur les 5 pages : **Performance 99-100 · Accessibilité 100 · Bonnes pratiques 100 · SEO 100**.
Corrections : contraste des couleurs (AA), ordre des titres, image principale chargée en priorité, pied de page stable pendant le chargement, `robots.txt`.

## Lancer en local
Dans VS Code : `Ctrl+Maj+P` → **Tasks: Run Task** → **Démarrer le portfolio**, ou deux terminaux :

```bash
cd backend  && npm install && npm run dev   # http://localhost:3000
cd frontend && npm install && npm run dev   # http://localhost:5173
```

## Structure
```
portfolio-sgb/
├── backend/   server.js · routes/ · lib/ · data/*.json · tests.http
├── frontend/  src/{components,pages,hooks} · public/ (images, CV)
├── tp1/       etudiants.js · analyse.js (TP1 JavaScript)
└── docs/      PROMPTS.md · captures/ · dossier PDF
```

## Mettre à jour le contenu
Modifier `backend/data/projets.json`, puis `git add . && git commit -m "…" && git push` : Vercel redéploie.

## Auteur
Mandaw Toure Seck — [GitHub](https://github.com/mantour14) · [LinkedIn](https://www.linkedin.com/in/mandaw-toure-seck)
