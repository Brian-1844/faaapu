# Faʻaʻapu

Application Android **hors ligne** pour gérer une exploitation agricole en Polynésie française.

## Version 1 (ce qu'elle fait)
- **Parcelles** : nom, surface, lieu, sol et arrosage, total récolté dans l'année
- **Images** : chaque plante courante a son image 3D (faite avec Blender) ; on choisit la plante dans une grille d'images
- **Journal photo** : photos datées sur chaque parcelle et chaque culture (appareil photo ou galerie), avec légende, incluses dans la sauvegarde
- **Cultures** : annuelles ou pérennes. La récolte se compte en kg, régime, pièce, pied, botte, paquet, sac ou caisse, avec un poids moyen pour convertir en kg. L'app calcule le rendement (kg/m² et t/ha pour les cultures annuelles, quantité par pied et par an pour les cultures pérennes).
- **Récoltes** : destination (vendu, consommé ou donné, transformé, perdu), prix de vente en F CFP et lieu de vente. Les pertes sont comptées à part. Les totaux sont faits par mois et par plante.
- **Planning** : tâches par date, tâches répétées (de chaque jour à chaque mois), types adaptés (pollinisation de la vanille, coprah, préparation cyclone…)
- **Stock** : entrées, sorties (liées à une culture), inventaire, alerte de stock bas, délai avant récolte des traitements avec une alerte au moment de noter une récolte
- **Matériel** : état, prochain entretien, ajout de l'entretien au planning
- **Accueil** : boutons rapides, ventes du mois, tâches du jour, stock bas, matériel, récoltes proches, rappel de sauvegarde après 30 jours
- **Réglages** : texte plus grand, mode plein soleil, mode nuit, sauvegarde (dans le téléphone ou envoyée par WhatsApp ou e-mail), restauration, **vérification des mises à jour**

Les données restent dans le téléphone. Aucune connexion n'est nécessaire, sauf pour vérifier les mises à jour.

## Version 2 : gestion
- **Factures** en PDF (envoi par WhatsApp) : brouillon puis validation (numéro F-année-001, la facture ne se modifie plus), paiements en plusieurs fois, annulation par **avoir** numéroté (A-année-001), facture d'une récolte vendue (pas de double comptage)
- **Devis** (D-année-001) transformables en facture
- **TVA** : choisie une fois dans « Mes informations » (pas de TVA, 0, 5, 13, 16 %, et 1 % seulement hors archipel de la Société). À vérifier auprès de la DICP ou d'un comptable.
- **Dépenses** par catégorie (fret bateau, glace, cotisations, entraide…), ajoutées toutes seules lors d'un achat de stock avec prix
- **Budget** de l'année comparé au réel, mois par mois ; **Résumé** : rentré, sorti, reste, TVA à reverser
- **Contacts** clients et fournisseurs (un client qui a des factures ne peut pas être supprimé)
- PDF créés hors ligne avec jsPDF 4.2.1 (www/lib, licence MIT dans www/lib/jspdf-LICENSE.txt)
- Petit mot du jour, dicton du jour et petites blagues (désactivables dans les réglages)

Important : l'app aide à suivre la caisse, elle ne remplace pas une comptabilité. Faites vérifier les mentions des factures par la DICP ou un comptable.

## Prochaines versions prévues
- V3 : personnel (heures, présences, congés, préparation de la paie à faire valider par un comptable), aide intelligente hors ligne (alertes, prévisions)

## Le fichier build.yml (important)
Le fichier qui construit l'APK s'appelle **build.yml** et doit se trouver exactement ici dans le dépôt :
`.github/workflows/build.yml`
Le dossier `.github` commence par un point : il est souvent perdu en décompressant sous Windows ou en glissant les fichiers sur GitHub. Dans ce cas, sur GitHub : **Add file > Create new file**, tapez le nom `.github/workflows/build.yml`, puis collez le contenu du fichier build.yml.

## Publier une nouvelle version (sur GitHub, rien à installer sur le PC)
1. **Une seule fois** : dans le dépôt, ouvrir *Settings > Secrets and variables > Actions* et créer les 3 secrets `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD` et `KEY_ALIAS` avec le contenu du fichier privé `CLE-FAAAPU-PRIVEE.txt`. Il faut toujours garder la **même clé**.
2. Déposer les fichiers dans le dépôt `Brian-1844/faaapu`.
3. Créer une release avec un tag `v0.1.0`, puis `v0.1.1` pour la suivante, et ainsi de suite. GitHub construit l'APK et l'ajoute à la release.

Dans l'app, **Réglages > Vérifier les mises à jour** compare la version installée avec la dernière release et propose de télécharger le nouvel APK.

## Structure
```
www/index.html         l'application complète
www/manifest.json      version web installable
www/sw.js              cache hors ligne (version web seulement)
www/icon.svg, icon.png icône (tiare)
www/img/               bandeau et images des plantes (Blender)
resources/android/res/ icônes Android (copiées par build.yml)
package.json           versions Capacitor exactes
capacitor.config.json  identifiant pf.faaapu.app
.github/workflows/build.yml  construction et signature de l'APK
```
