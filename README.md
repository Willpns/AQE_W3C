# Projet Apex Moto - Site Vitrine Accessible

Ce dépôt contient le code source du mini-site "Apex Moto", développé dans le cadre de l'évaluation individuelle sur l'accessibilité numérique (WCAG) et les bonnes pratiques de qualité web.

## Description du projet

L'objectif de ce projet est de réaliser un site web performant, robuste et accessible, présentant une gamme de motos et une page produit détaillée. Le développement respecte une contrainte technique stricte : l'utilisation exclusive de HTML, CSS et JavaScript natifs (Vanilla), sans dépendance à des frameworks ou librairies externes (type Bootstrap, jQuery, React).

## Stack Technique

- **HTML5** : Structure sémantique respectant les normes W3C.
- **CSS3** : Mise en page (Flexbox, Grid), gestion des variables et responsive design.
- **JavaScript (ES6)** : Gestion des interactions (menu, modale, carrousel, validation de formulaire) sans dépendances.

## Fonctionnalités et Accessibilité

Le site a été conçu pour respecter les directives WCAG 2.1 (niveaux A et AA). Les fonctionnalités suivantes ont été implémentées :

### 1. Structure et Navigation
- Utilisation des balises sémantiques (header, nav, main, section, footer, article, aside).
- Liens d'évitement ("Passer au contenu principal") fonctionnels.
- Gestion du focus visible pour la navigation au clavier.
- Fil d'Ariane et indication de la page active dans le menu.

### 2. Formulaires
- Association explicite des étiquettes (label) et des champs (input).
- Regroupement des champs liés via fieldset et legend.
- Validation des données côté client via JavaScript (Regex) avec messages d'erreurs explicites liés via l'attribut aria-describedby.
- Gestion des attributs autocomplete pour faciliter la saisie.

### 3. Page Produit (produit.html)
- **Carrousel accessible** : Contrôlable au clavier, boutons explicites, bouton pause pour arrêter le défilement automatique.
- **Vidéo accessible** : Utilisation de la balise video HTML5 avec sous-titres externes (.vtt) et attribut poster.
- **Liste de définitions** : Utilisation des balises dl, dt, dd pour expliciter le jargon technique.

### 4. Composants Interactifs
- **Modale** : Fenêtre de dialogue accessible (role="dialog"), gestion du piégeage du focus (focus trap) à l'ouverture, et fermeture via la touche Echap (Escape).
- **Accordeon** : Utilisation des attributs aria-expanded pour indiquer l'état des panneaux.

## Structure des fichiers

- index.html : Page d'accueil (Hero banner, présentation des gammes).
- collection.html : Liste des modèles disponibles.
- produit.html : Fiche produit détaillée (Ducati Panigale V4).
- contact.html : Formulaire de contact et de réservation.
- apropos.html : Présentation de l'entreprise.
- style.css : Feuille de style unique gérant l'ensemble du design et du responsive.
- script.js : Fichier JavaScript unique contenant la logique des composants.
- asset/ : Dossier contenant les médias (images, vidéo mp4, poster).
- subtitles.vtt : Fichier de sous-titres pour la vidéo produit.

## Installation et Lancement

Ce projet étant statique, aucune installation de dépendances (npm, composer) n'est requise.

1. Cloner ce dépôt ou télécharger l'archive.
2. Ouvrir le fichier index.html dans un navigateur web moderne (Chrome, Firefox, Edge).

## Rapports de Conformité

Le projet a été audité via les outils suivants :
- W3C Validator : Code HTML valide.
- Google Lighthouse : Audit accessibilité et bonnes pratiques.
- WAVE Evaluation Tool : Vérification de l'absence d'erreurs de contraste et de structure.