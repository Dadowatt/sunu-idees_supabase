# Sunu-idée

## Présentation

Sunu-idée est une application web de type Single Page Application (SPA) permettant de partager des idées de manière anonyme au sein d'une communauté.

Le projet a évolué d’une version basée sur le LocalStorage vers une architecture moderne utilisant Supabase pour la base de données, Vercel pour le déploiement et une intelligence artificielle via OpenRouter pour la classification automatique des idées.

---

## Lien du projet

https://sunu-idees-supabase.vercel.app/

---

## Déploiement

L’application est déployée sur Vercel et fonctionne avec des fonctions serverless pour gérer les appels API sécurisés vers OpenRouter.

---

## Objectif du projet

L’objectif est de développer une SPA permettant de :

- Créer des idées
- Classer automatiquement les idées grâce à une IA
- Afficher les idées sous forme de cartes dynamiques
- Modifier les idées existantes
- Supprimer des idées
- Archiver des idées
- Filtrer les idées par catégorie
- Sauvegarder les données dans une base cloud (Supabase)

---

## Fonctionnalités principales

### Création d’une idée

Un formulaire permet d’ajouter une nouvelle idée avec :

- Un titre
- Une description
- Une catégorie générée automatiquement par une intelligence artificielle

L’IA analyse le contenu et attribue une catégorie parmi :

- pedagogie
- campus
- technique
- evenement

---

## Fonctionnalités complémentaires

- filtrage des idées par catégorie
- système de likes dynamique
- système d’édition des idées
- suppression des idées avec confirmation
- archivage des idées
- affichage dynamique des dates
- protection contre l’injection HTML (sanitization des données utilisateur)
- gestion des erreurs côté API
- classification automatique des idées via OpenRouter
- stockage cloud via Supabase

---

## Intelligence artificielle

L’application utilise OpenRouter pour analyser le contenu des idées et attribuer automatiquement une catégorie.

Le système fonctionne ainsi :

- envoi d’un prompt depuis le frontend vers une API Vercel
- appel sécurisé à OpenRouter côté backend
- récupération de la réponse IA
- nettoyage et validation de la catégorie
- retour d’une catégorie fiable au frontend

Une validation est effectuée côté backend pour éviter les valeurs invalides et garantir la cohérence des données.

---

## Affichage des idées

Les idées sont affichées dynamiquement sous forme de cartes.

Chaque carte contient :

- Le titre
- La catégorie
- La description
- Le nombre de likes
- La date de publication
- Le statut (actif ou archivé)

---

## Modification d’une idée

Chaque idée peut être modifiée via un bouton d’édition.

Le formulaire est automatiquement pré-rempli avec les données existantes.

---

## Suppression d’une idée

Une idée peut être supprimée définitivement après confirmation.

La suppression est synchronisée avec la base de données Supabase.

---

## Archivage des idées

Les idées peuvent être archivées sans être supprimées.

Les idées archivées sont :

- visuellement grisées
- barrées
- marquées comme "Archivé"

---

## Système de likes

Chaque idée peut être likée ou unlikée.

Le nombre de likes est mis à jour en temps réel et stocké dans Supabase.

---

## Filtrage par catégorie

Un filtre permet d’afficher uniquement les idées correspondant à une catégorie sélectionnée.

Par défaut, toutes les idées sont affichées.

---

## Technologies utilisées

- HTML5
- CSS3 / Tailwind CSS
- JavaScript (ES6+)
- Supabase
- OpenRouter API
- Vercel (hébergement + API serverless)

---

## Architecture du projet

Le projet repose sur une architecture en trois parties :

- Frontend : application SPA en JavaScript vanilla
- Backend : fonctions serverless sur Vercel (api/chat.js)
- Base de données : Supabase

Flux de données :

- le frontend envoie une idée
- le backend appelle l’IA OpenRouter
- la réponse est validée et normalisée
- les données sont stockées dans Supabase
- le frontend affiche les données dynamiquement

---

## Installation et utilisation

### 1. Cloner le projet

```bash
git clone https://github.com/ton-repo/sunu-idees.git
cd sunu-idees

## 2. Installer Vercel CLI
npm install -g vercel

## 3. Lancer le projet en local
vercel dev

## 4. Configuration des variables d’environnement
vercel env add sunu_idee

## Ou ajouter dans un fichier .env :
sunu_idee=VOTRE_CLE_OPENROUTER

## 5. Configuration Supabase
Créer un projet sur Supabase :

https://supabase.com

## Puis récupérer :
SUPABASE_URL
SUPABASE_ANON_KEY

## Les ajouter dans le code :
const supabaseUrl = "VOTRE_SUPABASE_URL";
const supabaseKey = "VOTRE_SUPABASE_ANON_KEY";

## 6. Structure de la base de données
id (primary key)
titre (text)
description (text)
categorie (text)
likes (integer)
liked (boolean)
archive (boolean)
date (timestamp)

## 7. Lancer l’application
Une fois la configuration terminée :
démarrer avec vercel dev
ouvrir http://localhost:3000
utiliser l’application avec IA + Supabase

## Prérequis
Node.js installé
Compte Supabase
Clé API OpenRouter
Vercel CLI installé