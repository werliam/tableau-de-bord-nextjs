<a href="README.en.md">[English](README.en.md)</a>

# Application de tableau de bord Next.js

Application web interactive avec navigation latérale, liste de produits, panier, recherche et pages statiques.

## Contexte

**Cours** : Cadriciel Web côté serveur (Next.js)  
**Session** : Hiver 2027  
**Établissement** : Collège Ahuntsic (AEC Programmation web)

**Travail d'équipe** : Aucun (projet individuel)  
**Base fournie par le prof** : Structure de base Next.js App Router avec en-tête et pied de page partagés

## Fonctionnalités

- En-tête et pied de page partagés
- Liste de produits et panier interactifs
- Page utilisateur et bouton de commande
- Pages à propos et recherche
- Tableau de bord avec navigation latérale et compteur

## Technologies

Next.js 16, React 19, JavaScript, CSS

## Lancer le projet

```bash
npm install
npm run dev
```

Ouvrir http://localhost:3000 dans le navigateur.

## Structure

```
src/
└── app/
    ├── components/  # Boutons, listes, panier, utilisateurs
    ├── dashboard/   # Pages avec navigation latérale
    ├── produit/     # Page produit unique
    ├── recherche/   # Système de recherche
    ├── user/        # Page utilisateur
    ├── about/       # Page à propos
    ├── page.js      # Page d'accueil
    └── layout.js    # Mise en page racine
```

## Licence

MIT – voir [LICENSE](LICENSE)