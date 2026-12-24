# Le Pêcheur de l'Océan · Commandes des fêtes

Outil de gestion des commandes de plateaux de fruits de mer : saisie des tickets du carnet, planning des retraits, marchandise à prévoir en kilos et impression des bons.

Hébergement : GitHub Pages. Données : Firebase (Firestore + Authentication).

## Mise en route (une seule fois)

### 1. Créer le projet Firebase
1. Va sur https://console.firebase.google.com et connecte-toi avec un compte Google.
2. « Créer un projet », nomme-le `pecheur-ocean`, désactive Google Analytics, puis valide.

### 2. Activer la connexion
1. Menu de gauche : Créer (Build) > Authentication > Commencer.
2. Onglet « Mode de connexion » : choisis « Adresse e-mail/Mot de passe », active-la, puis enregistre.
3. Onglet « Utilisateurs » > « Ajouter un utilisateur » : crée le compte de la poissonnerie, par exemple `commandes@pecheur-ocean.fr` avec un bon mot de passe. L'e-mail n'a pas besoin d'exister vraiment.
4. Onglet « Paramètres » > « Domaines autorisés » > « Ajouter un domaine » : `marroqui932.github.io`.

### 3. Créer la base de données
1. Créer (Build) > Firestore Database > Créer une base de données.
2. Emplacement : `eur3 (europe-west)`. Mode : production.
3. Onglet « Règles » : remplace tout par le contenu du fichier `firestore.rules`, puis clique sur « Publier ».

### 4. Relier le site à Firebase
1. Roue dentée > Paramètres du projet > « Vos applications » > icône Web `</>`.
2. Nom : `site`. Ne coche pas Firebase Hosting. Clique sur « Enregistrer l'application ».
3. Copie les valeurs de `firebaseConfig` (apiKey, authDomain…) dans `firebase-config.js`, à la place des `A_REMPLIR`.

### 5. Premier lancement
1. Ouvre https://marroqui932.github.io/pecheur et connecte-toi.
2. Onglet Produits : « Importer le catalogue de la poissonnerie » (44 produits repris de l'ancienne application), puis renseigne les prix et le poids moyen d'une pièce.

## Comptes de consultation pour les employés
Un compte dont l'e-mail finit par `@vue.pecheur` voit tout (commandes, planning, recherche, impressions) et peut changer le statut des commandes, mais rien d'autre. C'est bloqué aussi dans la base de données, pas seulement à l'écran.
1. Firebase > Authentication > Utilisateurs > « Ajouter un utilisateur » : par exemple `equipe@vue.pecheur` avec un mot de passe. L'e-mail n'a pas besoin d'exister.
2. Firestore Database > Règles : remplace tout par le contenu de `firestore.rules`, puis « Publier » (à refaire chaque fois que ce fichier change).

## Bouton « Appeler »
Le bouton **Appeler** (en bas à gauche sur ordinateur, en haut sur téléphone) fait sonner tous les autres appareils où le site est ouvert, avec un message si on en écrit un. Le téléphone affiche un grand écran rouge et sonne jusqu'à ce qu'on appuie sur **OK** ou **J'arrive** (« J'arrive » prévient l'appareil qui a appelé).
Sur iPhone : le site doit être ouvert et l'écran allumé, et il faut avoir touché l'écran une fois depuis l'ouverture (sinon Safari bloque le son). Un iPhone ne peut pas vibrer depuis un site.
Il faut que les règles de `firestore.rules` soient publiées dans Firebase (elles autorisent la collection `alertes`).

## Installer sur l'iPhone
Ouvre le site dans Safari, puis touche Partager > « Sur l'écran d'accueil ». L'app s'ouvre en plein écran avec son icône.

## Bon à savoir
- Ouvre le site une première fois avec du réseau sur chaque appareil : ensuite il s'ouvre aussi sans réseau (`sw.js`). Sans réseau, tu peux consulter et modifier les commandes : les changements partent au retour du réseau.
- Onglet Commandes, tout en bas : « Sauvegarder les commandes (Excel) » enregistre un fichier CSV avec toutes les commandes.
- Statuts d'un plateau : À préparer, À assembler (pesé, en attente de l'écailler), Prêt (plateau fait), Retiré. D'un sac : À préparer, Prêt (emballé), Retiré. Imprimer, « Plateaux pour l'écailler » : les plateaux qui restent à faire, par heure.
- Poissons : dans la commande, choisis le poisson, le type (filet, entier, pavé, dos, darne), puis la quantité en pièces ou en grammes. Chaque poisson et type a son prix dans Produits.
- Poids d'une pièce : le calibre du nom est utilisé, au milieu (30/40 = 35 au kilo, U10 = 7,5 au kilo). Sans calibre, il se note dans Produits, « 1 pièce (g) ».
- Codes PLU de la balance : ils se notent dans Produits, et la feuille s'imprime depuis Imprimer, « Codes PLU de la balance ».
- Onglet Data : ventes prévues, argent à encaisser, commandes à compléter, produits les plus vendus, heures chargées et poids réels à la pesée.
- Pour retirer l'accès à quelqu'un, change le mot de passe dans Firebase > Authentication.
