# DoseMoi 🌿

> Une appli simple pour savoir quels compléments alimentaires prendre, à quelle dose, à quel moment et pour combien de temps. **Un clic sur un ressenti = un conseil clair.**

## ✨ Fonctionnalités

- **Accueil épuré** : pourquoi se complémenter, comment bien choisir, et un bouton pour commencer.
- **Choix direct par symptôme** : 12 ressentis fréquents (fatigue, sommeil, stress, digestion, immunité, peau…). Un clic → conseils personnalisés immédiats.
- **Conseils précis** : 3 à 5 compléments par symptôme avec **dose**, **moment de prise**, **durée** de la cure, formes recommandées et précautions.
- **12 recettes bien-être avec photos** : 4 salées + 4 sucrées + 4 boissons, chacune avec une photo et liée à un besoin (énergie, sommeil, immunité, digestion…).
- **Mon agenda** : suivi des cures en cours — depuis quand vous prenez chaque complément, combien de jours restent, avec barre de progression. Historique des cures terminées conservé.
- **5 livres de référence** : sélection d'ouvrages reconnus pour aller plus loin.
- **Bibliothèque de compléments** : 16 fiches détaillées accessibles depuis le pied de page.
- **100 % local** : aucune donnée envoyée à un serveur. Tout est stocké dans le navigateur (localStorage).

## 🎨 Design

Palette **vert sauge & terracotta** sur fond crème — naturelle, apaisante, moderne.
Police titres : Fraunces (serif élégant). Police corps : Inter (lisible et claire).

## 📂 Structure des fichiers

```
dosemoi/
├── index.html              ← Accueil épuré (pourquoi + comment + Commencer)
├── symptomes.html          ← Grille des 12 ressentis
├── resultat.html           ← Conseils pour un ressenti (?s=fatigue)
├── recettes.html           ← 12 recettes avec photos (salées / sucrées / boissons)
├── agenda.html             ← Suivi des cures (en cours + historique)
├── livres.html             ← 5 livres de référence
├── complements.html        ← Bibliothèque des fiches compléments
├── assets/
│   ├── style.css           ← Tous les styles
│   ├── script.js           ← Toute la logique JS
│   └── data.js             ← Compléments, symptômes, recettes (avec URL photo)
└── README.md
```

## 🖼 Photos des recettes

Chaque recette a un champ `image` dans `assets/data.js` pointant vers une photo Unsplash.
Si vous voulez utiliser vos propres photos :

1. Créez un dossier `assets/images/recettes/`
2. Déposez vos photos (.jpg) avec le nom de la clé de recette (ex : `bowl_saumon.jpg`)
3. Dans `data.js`, remplacez l'URL Unsplash par `assets/images/recettes/bowl_saumon.jpg`

Si une URL ne charge pas, un dégradé sauge/terracotta avec l'emoji s'affiche en repli — l'apparence reste cohérente.

## 🚀 Mettre le site en ligne avec GitHub Pages

### Étape 1 — Créer un compte GitHub

Si vous n'en avez pas déjà un : rendez-vous sur [github.com](https://github.com) et créez un compte (gratuit).

### Étape 2 — Créer un nouveau dépôt (repository)

1. Cliquez sur le **+** en haut à droite → **New repository**.
2. Nom du dépôt : `dosemoi` (ou ce que vous voulez).
3. Cochez **Public**.
4. Cliquez sur **Create repository**.

### Étape 3 — Uploader les fichiers

La méthode la plus simple (sans terminal) :

1. Sur la page du dépôt vide, cliquez sur **"uploading an existing file"**.
2. Glissez-déposez **tout le contenu** du dossier `dosemoi/` (index.html, symptomes.html, resultat.html, recettes.html, agenda.html, livres.html, complements.html, le dossier assets, etc.) — **PAS le dossier parent**, mais bien son contenu.
3. Tout en bas, cliquez sur **Commit changes**.

### Étape 4 — Activer GitHub Pages

1. Sur la page du dépôt, cliquez sur **Settings** (en haut).
2. Dans le menu de gauche, cliquez sur **Pages**.
3. Sous **Source**, sélectionnez la branche **main** et le dossier **/ (root)**.
4. Cliquez sur **Save**.
5. Patientez 1 à 2 minutes. Une URL apparaîtra du type :
   `https://VOTRE-NOM-UTILISATEUR.github.io/dosemoi/`

Le site est en ligne ! 🎉

### Méthode alternative (avec terminal / git)

Si vous êtes à l'aise avec git :

```bash
cd dosemoi
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/VOTRE-NOM-UTILISATEUR/dosemoi.git
git push -u origin main
```

Puis activez Pages dans les Settings du dépôt (étape 4 ci-dessus).

## 🛠 Tester en local

Ouvrez simplement `index.html` dans votre navigateur. Aucune installation, aucune dépendance.
Pour une expérience plus propre (rechargement automatique, etc.), vous pouvez utiliser :

```bash
# avec Python (déjà installé sur macOS)
cd dosemoi
python3 -m http.server 8000
# → http://localhost:8000
```

## ✏️ Personnaliser

### Ajouter un symptôme

Ouvrez `assets/data.js` et ajoutez une entrée dans le tableau `SYMPTOMES` avec : `nom`, `emoji`, `intro`, `complements` (liste de `{key, pourquoi}`), `conseil` (bon réflexe) et `recettes` (clés de recettes liées).

### Ajouter un complément

Toujours dans `data.js`, ajoutez une entrée dans l'objet `COMPLEMENTS`. Référencez ensuite sa clé depuis n'importe quel symptôme.

### Ajouter une recette

Dans `data.js`, dans l'objet `RECETTES`. Type accepté : `salee`, `sucree`, `boisson`. Ajoutez sa clé à un symptôme pour la faire apparaître dans la page résultat.

### Changer la palette de couleurs

Tout en haut de `assets/style.css`, vous trouverez les variables CSS `--sage-*` et `--terra-*`. Modifiez-les pour changer toute l'identité visuelle d'un coup.

## ⚠️ Mentions importantes

Ce site fournit des **conseils informatifs** fondés sur les recommandations de l'**ANSES** (Agence nationale de sécurité sanitaire de l'alimentation) et de l'**EFSA** (Autorité européenne de sécurité des aliments). Il ne s'agit **pas** d'un dispositif médical et ces conseils **ne remplacent pas l'avis d'un professionnel de santé**.

Toute personne sous traitement médicamenteux, enceinte, allaitant ou souffrant d'une pathologie chronique doit consulter son médecin ou son pharmacien avant toute supplémentation.

## 📜 Licence

Projet personnel. Vous êtes libre de l'utiliser, le modifier, le faire évoluer.

---

Fait avec ❤️ par une infirmière qui en avait assez de voir tout le monde se complémenter à l'aveugle.
