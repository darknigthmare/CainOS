# Contrat de techniques partagées — correction de l'audit

Le générateur buildExpansionKit personnalise le nom avec def.name et la description, mais partage les slots et fields (specialDown level mid). Les 40 extensions et 46 invités ont donc 860 emplacements à examiner, non 860 techniques uniques exigées. Le nom de projectile inclut le nom du combattant : un invité distinct ne devrait normalement pas retrouver un nom de FIGHTERS ; vérifier les collisions de noms et le fallback en exécution.

## Source exacte
```js
const moveText = {
  light: ['Coup léger', 'une frappe rapide de contact'],
  heavy: ['Coup fort', 'une frappe haute plus lente'],
  low: ['Coup bas', 'une attaque basse de contrôle'],
  throw: ['Saisie', 'une projection au contact'],
  special: ['Projectile', 'un accessoire lancé à distance'],
  specialDown: ['Piège au sol', 'un accessoire posé au sol'],
  specialForward: ['Avancée', 'une frappe qui avance'],
  specialBack: ['Riposte', 'une défense de contact'],
  super: ['Finale', 'une grande finale de spectacle'],
  utility: ['Récupération', 'une pause de stabilité']
};

export function buildExpansionKit(def) {
  return Object.fromEntries(Object.entries(moveText).map(([slot, [label, action]]) => [slot, {
    name: `${label} de ${def.name}`,
    description: `${def.name} utilise ${action} adaptée pour Encore, sans reproduire une scène de la série.`,
    fields: slot === 'specialDown' ? { level: 'mid' } : {}
  }]));
}
```

## Matrice de réception des invités
| ID | Kit | Projectile dédié par ID | Test à réaliser |
|---|---|---|---|
| mannequin | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| additionalvoices | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| stupidburgermannequin | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| cerealmannequin | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| peekingmannequin | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| bonepastor | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| abigailbrooks | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| suzieackerman | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| zoeyraghavan | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| rileyverselis | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| grantbest | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| leeroymateo | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| jaxfather | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| jaxmother | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| evilpomni | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| eviljax | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| evilragatha | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| evilkinger | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| evilzooble | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| evilorbsman | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| jaxmindviolent | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| jaxmindcomic | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| jaxmindtrapped | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| horrorghost | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| horrormonster | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| ragathamothershadow | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| laughingshadows | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| gloinkstar | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| gloinkcube | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| gloinkpyramid | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| gloinkcrescent | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| gloinkpin | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| gloinkround | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| sun | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| moon | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| truthtellerfish | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| liarfish | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| creditsfish | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| healingbutterfly | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| themachine | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| floatingworm | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| abigailfriendone | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| abigailfriendtwo | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| bestchildren | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| destinybest | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |
| fourthcrocodile | Partagé | Non enregistré par la boucle FIGHTERS | Tir, reflet, cache, fallback |

Priorité : corriger la couverture sans modifier les sauvegardes ni attribuer des pouvoirs canoniques. Les projections peuvent conserver le kit commun. Aucun test exécuté, aucun code modifié.
