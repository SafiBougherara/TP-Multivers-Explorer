# Architecture — Multivers Explorer

## Vue d'ensemble

Application React (Vite) organisée en **3 couches** : Services → Composants → Pages.

```
src/
├── main.jsx
├── App.jsx
├── index.css
├── services/
│   └── api.js
├── components/
│   ├── Header.jsx
│   ├── CharacterCard.jsx
│   ├── CharacterGrid.jsx
│   ├── Pagination.jsx
│   └── EvaluationForm.jsx
└── pages/
    ├── HomePage.jsx
    └── CharacterDetail.jsx
```

---

## Couche Services — `src/services/`

| Fichier | Rôle |
|---|---|
| `api.js` | Centralise les appels fetch vers `rickandmortyapi.com`. Expose `fetchCharacters(url)` et `fetchCharacterById(id)`. Aucune logique UI ici. |

---

## Couche Composants — `src/components/`

Composants **réutilisables et sans état global**. Reçoivent leurs données via props.

| Fichier | Rôle |
|---|---|
| `Header.jsx` | Barre de navigation sticky avec le logo/lien retour accueil. |
| `CharacterCard.jsx` | Affiche une carte personnage (image, nom, espèce). Déclenche `onClick` au clic. |
| `CharacterGrid.jsx` | Mappe une liste de personnages en grille de `CharacterCard`. Gère la navigation vers `/character/:id`. |
| `Pagination.jsx` | Boutons Précédent / Suivant. Désactivés si `info.prev` / `info.next` est `null`. |
| `EvaluationForm.jsx` | Formulaire Formik + validation Zod. Ouvre une modale `<dialog>` native via `useRef` à la soumission valide, puis remet le formulaire à zéro. |

---

## Couche Pages — `src/pages/`

Pages **avec état** (`useState`, `useEffect`). Orchestrent les appels API et passent les données aux composants.

| Fichier | Rôle |
|---|---|
| `HomePage.jsx` | Gère l'URL courante de pagination, déclenche `fetchCharacters`, affiche `CharacterGrid` + `Pagination` + états loading/error. |
| `CharacterDetail.jsx` | Lit l'`:id` via `useParams`, déclenche `fetchCharacterById`, affiche les infos du personnage + `EvaluationForm`. |

---

## Fichiers racine

| Fichier | Rôle |
|---|---|
| `App.jsx` | Configure le `BrowserRouter` et déclare les 2 routes (`/` et `/character/:id`). Monte le `Header`. |
| `main.jsx` | Point d'entrée — monte `<App>` dans le DOM. |
| `index.css` | Design system global : thème sombre, grille, cartes, formulaire, modale. |

---

## Flux de données

```
URL change
  └─► Page (useState / useEffect)
        └─► api.js (fetch)
              └─► Composants (props)
                    └─► UI
```

Les données remontent **une seule fois** depuis l'API vers la page, puis descendent via props — pas de state global ni de contexte.
