# Bazaar

Boutique en ligne de produits artisanaux marocains. Projet de fin d'études, partie front-end.

## Fonctionnalités

- Catalogue, recherche, tri et fiche produit avec avis
- Panier, liste de souhaits et suivi des commandes
- Paiement par carte avec Stripe
- Inscription, vérification de l'e-mail et réinitialisation du mot de passe
- Espace d'administration : produits, catégories, commandes, utilisateurs et statistiques

## Technologies

React, Redux Toolkit (RTK Query), React Router, Tailwind CSS, Stripe, Recharts. Le back-end est une API Laravel avec Sanctum.

## Installation

Copier `.env.example` vers `.env`, renseigner les deux valeurs, puis :

```bash
npm install
npm run dev
```

L'API Laravel doit être disponible à l'adresse indiquée dans `VITE_BACK_END_API`.
