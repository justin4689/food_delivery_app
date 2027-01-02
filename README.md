# Cook – Food delivery app

🇫🇷 [Présentation en français](#présentation-en-français)

A food delivery app for iOS and Android, built with Expo and React Native.

![Home, restaurant and order tracking screens](docs/cover.jpg)

[See all screenshots](docs/screenshots) · [Video file](docs/demo.mp4)

https://github.com/user-attachments/assets/4d3e45ac-5b3b-484b-84af-0ed9f4d90534

## Features

- Onboarding, sign in, sign up and password reset screens
- 21 restaurants and 50 dishes, with a menu for each type of food
- Search across restaurants and dishes
- Filters by category, sort order and delivery fee, shared by every list
- Cart with sizes, quantities and a voucher
- Checkout, order tracking, history, re-order and ratings
- Profile, favorites and payment methods

This is a front-end demo: the data is fake and kept in memory. There is no backend, no real payment and any email and password can sign in.

## Présentation en français

Cook est une application mobile de livraison de repas pour iOS et Android. On choisit un restaurant, on compose son panier, on commande, puis on suit la livraison.

### Fonctionnalités réalisées

- **Compte :** écrans d'accueil, connexion, inscription, vérification par code et mot de passe oublié
- **Catalogue :** 21 restaurants et 50 plats, avec un menu adapté à chaque type de cuisine
- **Recherche :** dans les restaurants et dans les plats
- **Filtres :** par catégorie et par frais de livraison maximum, avec un tri (plus proche, recommandé, en promotion, plus populaire, plus rapide)
- **Panier :** tailles, quantités, bon de réduction et total calculé automatiquement
- **Commande :** adresse, choix du paiement (PayPal, espèces ou carte), suivi du livreur
- **Après la commande :** historique, nouvelle commande en un geste, note du restaurant
- **Profil :** informations personnelles, favoris, moyens de paiement et adresse de livraison

### À savoir

C'est une démonstration de l'interface : les données sont fictives, il n'y a ni serveur ni paiement réel. L'application a été testée sur le simulateur iOS.

**Technologies :** Expo SDK 58, React Native, TypeScript, Expo Router.

## Built with

- Expo SDK 58, React Native and TypeScript
- Expo Router for navigation
- React Context for state

## Run it

```bash
npm install
npx expo start
```

Then press `i` for the iOS simulator or `a` for Android. So far the app has been tested on the iOS simulator only.

## Credits

- Design: [Cook – Food & Drink Delivery Mobile App UI Kit](https://www.figma.com/design/7WgDyYJpR7ExJivCVBFevd/), from Figma Community
- Extra photos: Wikimedia Commons, listed in [CREDITS.md](assets/images/CREDITS.md)
- Brand names and logos belong to their owners and are only used as sample content
