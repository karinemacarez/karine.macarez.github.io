# Site Karine Macarez — GitHub Pages
Décompresser le ZIP et importer son contenu à la racine du dépôt GitHub (pas le dossier parent). Settings → Pages → Deploy from a branch → main → / (root). Ne pas changer le DNS du domaine actuel avant validation.

## Modifier le contenu
- publications.json : copier une fiche existante, conserver les guillemets et séparer les fiches par des virgules. Les catégories sont automatiques, les articles sont triés par année. `abstract` contient le résumé officiel, `overview` un résumé de présentation. `doi` peut contenir le DOI seul. Les champs facultatifs peuvent rester vides.
- teaching.json, talks.json, news.json : même principe. `url` permet de joindre un syllabus ou un lien externe.
- index.html : biographie, recherche, projets numériques, public scholarship, contact.
- Images : importer dans assets/images/ avec le nom indiqué dans le HTML ou JSON. Portrait : portrait.jpg ; thèse : dreyfus.jpg ; archive : postcards.jpg ; manuscrit : froissart.jpg. Les autres noms sont dans publications.json. Aucun visuel d'archive n'est fourni.
- PDF : déposer dans assets/pdf/ ; cv.pdf est détecté automatiquement. Pour les autres PDF, indiquer le chemin dans le JSON.
- Pour prévisualiser localement, lancer `python -m http.server 8000` dans le dossier et ouvrir http://localhost:8000. L'ouverture directe du HTML ne charge pas les JSON dans certains navigateurs.
- Vérifier les références, les titres provisoires des publications à paraître, les coordonnées et les droits de diffusion avant publication. Ajouter les liens institutionnels dans Contact.
