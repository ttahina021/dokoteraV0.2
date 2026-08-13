# Dokotera — Plateforme de prise de rendez-vous médical

Recherche et réservation de médecins spécialistes, multi-établissement, pour le marché malgache. Web, iOS et Android.

Ce dépôt suit les choix du dossier de cadrage (BA → PO → Architecture) : monolithe modulaire côté backend, une base TypeScript partagée entre le web, l'API et les deux apps mobiles.

## Structure du monorepo

```
apps/
  api/              NestJS — API REST (Identité, Annuaire, Agenda, Réservation, Notifications)
  web/               Next.js — site patient, back-office établissement, back-office administration
  mobile-patient/    Expo (React Native) — recherche, réservation, notifications push
  mobile-medecin/    Expo (React Native) — agenda multi-établissement, validation des demandes

packages/
  shared/            Types de domaine partagés (DTOs, enums de statut) entre api/web/mobile
```

## Prérequis

- Node.js 20+
- npm 10+
- Pour le mobile : [Expo Go](https://expo.dev/go) sur un téléphone, ou Xcode / Android Studio pour les simulateurs

## Démarrage

```bash
npm install

npm run dev:api              # API NestJS — http://localhost:3333
npm run dev:web              # Next.js — http://localhost:3000
npm run dev:mobile-patient   # Expo — scanner le QR code avec Expo Go
npm run dev:mobile-medecin   # Expo — scanner le QR code avec Expo Go
```

## Références

- Dossier de spécifications, cadrage produit et architecture technique : voir l'artifact du projet (BA/PO/Architecture).
- Les statuts et règles de gestion (RG-01 à RG-14) mentionnés dans le code renvoient à ce dossier.
