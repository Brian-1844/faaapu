# Faʻaʻapu

Application Android **hors ligne** pour gérer une exploitation agricole en Polynésie française.

## Version 1 (ce qu'elle fait)
- **Parcelles** : nom, surface, lieu, sol et arrosage, total récolté dans l'année
- **Cultures** : annuelles ou pérennes. La récolte se compte en kg, régime, pièce, pied, botte, paquet, sac ou caisse, avec un poids moyen pour convertir en kg. L'app calcule le rendement (kg/m² et t/ha pour les cultures annuelles, quantité par pied et par an pour les cultures pérennes).
- **Récoltes** : destination (vendu, consommé ou donné, transformé, perdu), prix de vente en F CFP et lieu de vente. Les pertes sont comptées à part. Les totaux sont faits par mois et par plante.
- **Planning** : tâches par date, tâches répétées (de chaque jour à chaque mois), types adaptés (pollinisation de la vanille, coprah, préparation cyclone…)
- **Stock** : entrées, sorties (liées à une culture), inventaire, alerte de stock bas, délai avant récolte des traitements avec une alerte au moment de noter une récolte
- **Matériel** : état, prochain entretien, ajout de l'entretien au planning
- **Accueil** : boutons rapides, ventes du mois, tâches du jour, stock bas, matériel, récoltes proches, rappel de sauvegarde après 30 jours
- **Réglages** : texte plus grand, mode plein soleil, mode nuit, sauvegarde (dans le téléphone ou envoyée par WhatsApp ou e-mail), restauration, **vérification des mises à jour**

Les données restent dans le téléphone. Aucune connexion n'est nécessaire, sauf pour vérifier les mises à jour.

## Prochaines versions prévues
- V2 : clients, fournisseurs, devis, factures en PDF, charges et prévisionnel
- V3 : personnel (heures, présences, congés, préparation de la paie à faire valider par un comptable), aide intelligente hors ligne (alertes, prévisions)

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
www/icon.svg           icône
package.json           versions Capacitor exactes
capacitor.config.json  identifiant pf.faaapu.app
.github/workflows/apk.yml  construction et signature de l'APK
```
