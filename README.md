# 🌌 Multivers Explorer

Mini-application React permettant d'explorer les personnages de *Rick and Morty* via l'API publique.

## C'est quoi ?

Une SPA (Single Page Application) qui affiche une grille paginée de personnages, une page de détail par personnage, et un formulaire d'évaluation validé.

## Comment ça marche ?

- **Page d'accueil** : liste paginée via `https://rickandmortyapi.com/api/character`
- **Page de détail** : récupération par ID dans l'URL (`/character/:id`)
- **Formulaire** : validation stricte (Zod) + affichage des données soumises dans une modale `<dialog>` native

## Pourquoi ces choix ?

| Choix | Raison |
|---|---|
| **Vite + React** | Dev server rapide, HMR instantané |
| **react-router-dom** | Routing déclaratif, `useParams` pour l'ID |
| **Formik + Zod** | Séparation validation/UI, schémas typés et composables |
| **zod-formik-adapter** | Pont direct entre schéma Zod et Formik |
| **`<dialog>` natif + useRef** | Pas de lib tierce, API browser standard pour les modales |
| **Vanilla CSS** | Contrôle total, thème sombre sans surcharge |

## Lancer le projet

```bash
npm install
npm run dev
```

→ Ouvre [http://localhost:5173](http://localhost:5173)

## Dépendances

```json
"react-router-dom"    // Routing
"formik"              // Gestion de formulaire
"zod"                 // Schéma de validation
"zod-formik-adapter"  // Adaptateur Zod → Formik
```

---

## 🍕 Recette de la Pissaladière de ma daronne ⬇️

**Pour 6 personnes (ou 3 gros lards) — 45 min + 1h de repos**

### Ingrédients
- 1 pâte à pain (ou pâte feuilletée)
- 1,5 kg d'oignons
- 2 c.s. d'huile d'olive
- 1 bouquet garni (thym, laurier)
- 12 filets d'anchois à l'huile
- 100 g d'olives noires (niçoises de préférence mais au pire OSEF)
- Sel, poivre

### Étapes

1. **Confire les oignons** : émincer finement les oignons, les faire fondre à feu très doux dans l'huile d'olive pendant **40 à 50 min** (ils doivent être translucides et fondants, pas dorés). Ajouter le bouquet garni, saler TRES légèrement (les anchois sont déjà salés), poivrer.
2. **Préparer la pâte** : étaler la pâte sur une plaque huilée, laisser reposer 30 min.
3. **Garnir** : répartir les oignons confits sur la pâte. Disposer les filets d'anchois en croisillons, placer une olive dans chaque losange.
4. **Cuire** : four à 200 °C pendant **20 à 25 min**, jusqu'à ce que les bords soient dorés.

> 💡 Le secret : ne pas faire colorer les oignons — la confiture doit rester douce et sucrée (une mini goutte de miel vite fais mais faut pas déconner genre un tout petit peu pour être gourmand 🤙).
