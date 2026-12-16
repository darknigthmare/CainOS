# Audit des programmes de combat

Source : combat/session.mjs, PR 18. Extrait des contrats runtime :

```js
export const CHALLENGES = [
  { id: 'first-impact', name: 'Entrée en scène', text: 'Infliger 2 000 dégâts en 60 secondes.', goal: 2000, metric: 'damage', dummy: 'idle' },
  { id: 'guard', name: 'Le spectacle continue', text: 'Bloquer 5 attaques de la CPU en 60 secondes.', goal: 5, metric: 'blocked', dummy: 'cpu' },
  { id: 'combo', name: 'Un, deux, trois !', text: 'Réussir une séquence de 3 impacts avant la fin du combo.', goal: 3, metric: 'combo', dummy: 'idle' },
  { id: 'throw', name: 'Changement de place', text: 'Réussir 3 projections sur un adversaire qui garde.', goal: 3, metric: 'throws', dummy: 'block' },
  { id: 'specialist', name: 'Numéro personnel', text: 'Activer 4 techniques différentes pendant le même exercice.', goal: 4, metric: 'unique', dummy: 'idle' },
  { id: 'super', name: 'Le grand final', text: 'Toucher avec le grand final. La jauge est disponible.', goal: 1, metric: 'supers', dummy: 'idle' }
];
```

`const bosses = ['gloinkqueen', 'fudge', 'abstractedkaufmo', 'caine'].filter(id => roster.some(f => f.id === id));`

`let opponents = mode === 'boss' ? bosses : mode === 'survival' ? Array.from({ length: 10 }, (_, i) => others[(i * 3) % others.length]) : [...others.filter(id => id !== 'caine').slice(0, 5), 'caine'];`

## Écarts
Survie séquentielle, pas de horde simultanée. Boss Rush à quatre duels, pas de phases spécifiques prouvées. Arcade à six rencontres. Les défis sont des objectifs mesurables, pas des stages bonus autonomes. Prévoir ennemis de vague, invocations, IA de groupe, boss à phases, récompenses et tests distincts si ces modes sont retenus. Aucun test exécuté.
