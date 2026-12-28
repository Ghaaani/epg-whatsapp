# Prise en main en français

Le tableau aide l’équipe de l’École Polytechnique des Génies (EPG) à rechercher des stages à Fès. Vous pouvez changer la langue de l’interface sans modifier la langue du message de prospection.

## Essayer la démonstration

Extrayez le dossier complet. Ouvrez `index.html` puis choisissez **Français**. Sélectionnez une filière, ouvrez une fiche et relisez le brouillon en arabe. Pour tester la sauvegarde, ajoutez une note fictive et enregistrez le suivi. La démonstration contient douze fiches fictives et ne lance aucune conversation.

## Retrouver l’annuaire V10

1. Dans l’ancienne application, téléchargez la sauvegarde JSON. Conservez-la dans un dossier privé avec l’archive V10 d’origine.
2. Installez Python 3.10 ou plus récent. Ouvrez PowerShell à la racine du projet et exécutez la [commande de création de la copie privée](../README.md#use-the-original-v10-directory-privately). Adaptez le chemin du fichier ZIP ou HTML et choisissez un nouveau dossier hors du dépôt.
3. Ouvrez le fichier `index.html` du nouveau dossier avec le profil Chrome habituel. L’annuaire V10 d’origine contient 203 fiches réparties entre 12 métiers.
4. Cliquez sur **Restaurer une sauvegarde**. Vérifiez le fichier avant de confirmer le remplacement du suivi courant. Comparez les notes, les brouillons et les statuts de quelques fiches avec l’ancienne version.
5. Pour activer l’enregistrement expérimental des noms, ouvrez `chrome://extensions`. Désactivez les anciennes versions, activez le mode développeur et chargez le dossier `EPG_Chrome_Extension` de la copie privée. Cette étape est facultative.

## Contacter une entreprise

Sélectionnez une entreprise et vérifiez le numéro, la filière et le message. **Enregistrer et envoyer** ouvre une conversation préremplie. L’extension peut enregistrer un nom dans WhatsApp. Elle doit conserver les noms existants sans la mention V2. Si elle affiche une alerte, vérifiez la fiche à la main.

**Vous gardez la décision d’envoi.** Relisez la conversation et cliquez vous-même sur **Envoyer** dans WhatsApp. Revenez dans le tableau et choisissez le statut correspondant. **Enregistrer, puis suivant** passe à l’entreprise suivante. Une note non enregistrée reste en place quand vous changez de fiche, avec la mention **Pas encore enregistré**, mais elle est perdue si vous fermez la page. Respectez les refus de contact.

Le CSV sert à consulter le suivi. La sauvegarde JSON sert à le restaurer. Conservez ces deux fichiers en privé. L’[aide détaillée](USER_GUIDE.md) décrit les compteurs et les incidents courants.

## Retrouver une réponse

Tapez `mecanique` pour afficher **Mécanique automobile**. Filtrez par **Réponse positive**, **Réponse négative** ou **Appel effectué**. Les chiffres arabes et latins fonctionnent aussi pour la recherche par téléphone. Vérifiez le nom dans le panneau avant toute action. Cliquez sur **Réinitialiser** pour retrouver toute la liste. Le suivi enregistré reste intact.
