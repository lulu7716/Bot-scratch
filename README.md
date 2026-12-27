# Scratch Scout

Petit outil web pour repérer, dans un studio Scratch public, les membres dont le profil public mentionne Scratch ou la création de jeux.

## Utilisation
1. Active GitHub Pages dans Settings → Pages → Deploy from a branch → main → / (root).
2. Ouvre le site, puis colle le lien ou l'identifiant du studio Scratch.
3. Clique sur Analyser les membres.
4. Les profils dont la bio ou le statut public contient des mots-clés pertinents s'affichent. Tu peux filtrer et exporter les résultats en CSV.

## Respect de Scratch et confidentialité
- Lecture uniquement des données publiques via l'API publique de Scratch.
- Aucun mot de passe, cookie, compte Scratch ou jeton d'authentification.
- Aucun accès aux projets.
- Aucune invitation, aucun commentaire, aucun suivi et aucun message automatique.
- Requêtes espacées pour limiter la charge ; le site s'arrête après 20 pages de membres.
- Les mots-clés donnent seulement un indice : ils ne prouvent pas qu'une personne souhaite être invitée.

Le navigateur doit pouvoir joindre api.scratch.mit.edu. Si Scratch bloque l'accès depuis le navigateur (CORS, disponibilité ou limitation), le site affichera une erreur ; ne pas contourner ces protections.

Scratch Scout est un outil indépendant, non affilié à Scratch ni à Griffpatch.
