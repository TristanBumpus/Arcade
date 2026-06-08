[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/EPuZs4J2)
# 582-4PA - TP #2
## Arcade des jeux TIM - Nouveau thème visuel, animations, et interface administrateur

---

## Contexte
Ce TP poursuit directement le projet de classe **Arcade des jeux TIM**. Vous devez bonifier l'application React/Firebase existante en ajoutant un nouveau style visuel, des animations d'interface plus riches et un espace d'administration sécurisé pour la gestion des jeux.

### Mission
Livrer une version améliorée de l'application qui inclut
1. une refonte visuelle (principalement CSS)
2. des animations UI liées aux interactions de données
3. une page admin pour gérer la collection des jeux

---

## Préparation de l'environnement (OBLIGATOIRE)
Pour ce TP, vous devez absolument travailler avec les collections nommées par moi dans le fichier `firebase/init`. Elles sont distinctes de celle de notre projet commun de classe, car nous ne voulons pas d'interférence entre les deux bases de code. Voici les étapes importantes à compléter (dans l'ordre) avant de commencer votre travail.
> Ces étapes doivent être complétées durant le cours du vendredi 1 mai (**je vais les compter dans l'évaluation en place de l'exercice #4** 😀)
1. Dans la console de votre compte `Firebase`, créez un nouveau projet. Dans ce projet, créez une nouvelle *appli web*. Configurez les deux services suivants : `Firestore` et `Authentication` (avec `GoogleProvider`). 
2. Renommer le fichier `.env.example` en `.env` et complétez les valeurs avec l'objet de configuration de votre appli `Firebase` que vous venez de créer.
3. Accédez aux *règles de sécurité* `Firestore`, et remplacez les règles actuelles par les règles temporaires du fichier nommé `prepa/regles-dangereuses.rules`. Publiez ces règles.
4. Maintenant on va testez l'appli `React` et générer les données de test : clonez le dépôt du TP2 localement, installez les modules `npm`, retirer les commentaires des deux lignes adéquates du composant `Appli`, et testez votre application dans le navigateur Web.
5. Vérifiez que la collection `tp2-arcadetim-jeux` a été créée. Si oui, remettre les commentaires sur les lignes de code dans le composant `Appli`, puis changer les règles de sécurité de `Firestore` en utilisant celle du fichier `prepa/regles-securitaires.rules` cette fois-ci.
6. Testez votre application : tout devrait fonctionner, l'affichage de la liste des jeux, le détail d'un jeu, connexion/déconnexion, aimes, commentaires, votes, et les messages *toast*.
7. Faites une compilation (*build*) de votre application (IMPORTANT).
8. De retour à la console `Firebase` : suivez les instructions pour configurer le service `Hosting`. Une fois vous avez complété toutes les étapes et votre appli est déployée sur le service d'hébergement, envoyez-moi un message sur `Teams` avec l'URL pour que je puisse tester le tout.

---

## Exigences fonctionnelles obligatoires

### 1) Refonte du thème visuel
- Modifier de façon significative l'apparence globale du site : couleurs, typographie, composition, composants visuels
- Conserver une interface responsive (mobile, tablette, bureau)
- Assurer la lisibilité et l'accessibilité de base (contraste suffisant, états visuels clairs, focus visible)

### 2) Animations UI des interactions
Ajouter des animations pertinentes, fluides et cohérentes pour les actions suivantes :
- Like ajouté/retiré
- Commentaire ajouté/retiré
- Vote modifié
- Année, filtre, ou tri modifié

Attendus :
- feedback visuel
- transitions non bloquantes
- cohérence des animations entre la galerie et la page détail

### 3) Page admin (*CRUD* jeux)
Implémenter une page admin accessible uniquement aux utilisateurs *administrateurs*.

#### Gestion du rôle admin
- Ajouter un indicateur de rôle dans la collection des utilisateurs (ajouter un champ nommé *estAdmin* à valeur booléenne)
- La page admin doit être accessible si un utilisateur ayant le rôle administrateur est connecté, et un message d'erreur doit être affiché dans le UI sinon
> :bangbang: Dès le démarrage du travail sur le TP, déployez votre appli sur `Firebase Hosting` et envoyez-moi une invitation à me connecter à votre appli (écrivez moi un message par `Teams`avec l'URL fonctionnelle de votre projet sur `Firebase Hosting`). Je vous réponderai dès que je me connecte à votre appli. De cette façon vous aurez mon profil dans votre collection `Firestore` et vous pouvez alors m'octroyer le rôle *admin* pour que je puisse évaluer votre travail. :bangbang:

#### Fonctions *admin* à implémenter
- Ajouter un jeu
- Modifier un jeu
- Supprimer un jeu (supprime le jeu et sa sous-collection *commentaires*)

#### Gestion des images (sans `Firebase Storage`)
La gestion des images ajoutées dynamiquement par l'utilisateur pour les jeux est rendue plus difficile par le fait que nous n'avons pas accès au service `Firebase Storage` avec notre compte `Firebase Spark`. Une solution **temporaire** serait de gérer les images en convertissant les fichiers téléversés par l'utilisateur au format `Base64` (dans cette méthode, les fichiers binaires sont convertis en texte en utilisant le code ASCI uniquement). Cette conversion a le désaventage d'augmenter la taille des données (par environ un tiers de plus), mais nous allons l'utiliser tout de même, faute de mieux, dans notre cours. Pour les besoins de ce travail, nous allons limiter ça à la seule image de *vignette* du projet (nous ne gèrerons pas les images additionnelles). Je vais vous aider en vous fournissant une fonction utilitaire qui fait la conversion (démo en classe). Lors de l'ajout ou de la modification d'un jeu :
- permettre de sélectionner une image de vignette (téléverser un fichier)
- convertir l'image en chaîne `Base64`
- stocker cette chaîne dans le champ approprié du document `Firestore`
- imposer une contrainte de taille stricte avant l'enregistrement : **maximum 300 ko**
- afficher un message d'erreur clair si la taille dépasse la limite

#### Règle d'intégrité des données (obligatoire)
Si un jeu est modifié (sans être supprimé), ses **likes** et ses **commentaires** (incluant leurs **votes**) doivent rester inchangés.

Concrètement :
- l'édition d'un jeu ne doit pas écraser ni réinitialiser les données sociales ;
- l'interface admin ne doit pas offrir d'actions pour ajouter, modifier ou supprimer *likes*, *commentaires*, et *votes*.

---

## Contraintes techniques
- Projet basé sur `React` + `Firebase` (*Authentication*, *Firestore*, *Hosting*)
- Code modulaire, lisible et maintenable
- Respect des bonnes pratiques de sécurité (contrôle des droits admin, protection des opérations d'écriture)

## Critères d'évaluation
- Refonte visuelle (qualité, cohérence, responsive) : 20 %
- Animations UI des interactions de données : 15 %
- Interface admin, fonctionnalités complètes (sécurisation du rôle, rôle admin m'a été assigné, etc.) : 50 %
- Qualité du code, déploiement, et remise incluant **tous** les *livrables* : 15 %

## Remise
- Date limite : 29 mai 2026

## Livrables
1. Dépôt `GitHub` assigné par `GH Classroom` à jour avec le code source complet
2. Application fonctionnelle déployée sans bogues sur `Firebase Hosting`
3. Lien visible à l'appli hébergée sur la page d'accueil du dépot `GitHub`
4. Mon profil utilisateur `Google` est dans votre collection `Firestore` et vous m'avez octroyé le rôle *admin*