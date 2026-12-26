# EP01 — Vague 05 : triples avec un parent du noyau

45450 combinaisons : 9 × C(101,2). Registre compact exhaustif, généré à la demande ; aucune image ni fiche individuelle finalisée. Avec les vagues précédentes : 49170 triples recensés sur 215820.

## Parents et algorithme reproductible

```js
const core = ["pomni","jax","ragatha","gangle","zooble","kinger","caine","bubble","kaufmo"];
const other = ["abel","abigailbrooks","abigailfriendone","abigailfriendtwo","abstractedjax","abstractedkaufmo","abstractedqueenie","abstractedribbit","additionalvoices","angel","aquaticabstraction","baronmildenhall","barrelmonkey","bestchildren","bizco","blueai","bonepastor","bulbcreature","candyguardblue","candyguardcyan","candyguardpurple","cellarabstraction","cerealmannequin","chad","chineseroomnpc","committeemember","cookiebutterfly","creditsfish","destinybest","disappearingguy","eviljax","evilkinger","evilorbsman","evilpomni","evilragatha","evilzooble","floatingworm","fourthcrocodile","fudge","ghostly","giantcentipede","gloinkcrescent","gloinkcube","gloinkpin","gloinkpyramid","gloinkqueen","gloinkround","gloinkstar","grantbest","gummigoo","gummyelephant","gummyworm","healingbutterfly","horrorghost","horrormonster","jaxfather","jaxmindcomic","jaxmindtrapped","jaxmindviolent","jaxmother","jeffery","laughingshadows","leeroymateo","liarfish","loolilalu","magentamannequin","mannequin","marthamildenhall","max","mildenhallsouls","ming","moon","orangemannequin","orbsman","originalabstractedgangle","originalabstractedkinger","originalabstractedpomni","originalabstractedragatha","originalabstractedzooble","oyster","peekingmannequin","pinkcyclops","queenie","ragathamothershadow","rattie","redmannequin","ribbit","rileyverselis","scratch","shrimpnpc","spike","spudsycustomer","stupidburgermannequin","sun","suzieackerman","themachine","truthtellerfish","wormo","yellowclown","yellowmannequin","zoeyraghavan"];
function* wave05() {
  for (const c of core)
    for (let i=0;i<other.length;i++)
      for (let j=i+1;j<other.length;j++)
        yield [c,other[i],other[j]].sort().join("+");
}
```

Contrôle effectué lors de la rédaction : 5050 IDs uniques par parent du noyau, 45450 au total ; les groupes sont disjoints car chaque ID contient exactement un parent du noyau.

## Contrats de production
Les deux parents hors noyau fournissent silhouette et matière ; le parent du noyau fournit expression et gestuelle. Réattribuer les canaux si nécessaire. Un seul corps lisible, aucun collage. Les roues sont une variante séparée. Les projections restent sur moniteur faute de corps sourcé. Signaler les formes d'une même identité et les attributions archive non confirmées.

| Famille | Direction |
| --- | --- |
| Deux résidents | Jouet hybride et personnalité cohérente |
| Deux PNJ | Fusion de fonctions d'aventure et matériaux |
| Deux créatures | Anatomie unifiée, appuis adaptés |
| Spectre et solide | Matière spectrale localisée |
| Astre et créature | Motif orbital et silhouette lisible |
| Abstraction et autre | Masse et yeux préservés |
| Projection et autre | Support numérique préservé |

Exemples originaux : Pomni/Sun/Moon (bouffon céleste), Jax/Max/Chad (lapin caïman gommeux), Ragatha/Queenie/Loolilalu (poupée royale sucrée), Gangle/Ghostly/Angel (spectre à rubans), Zooble/Orbsman/Gloink Queen (géométrie modulaire), Kinger/Baron/Martha (royauté spectrale), Caine/Blue AI/The Machine (présentateur automate), Bubble/Oyster/Cookie Butterfly (sphère à coquille et ailes), Kaufmo/Scratch/Ribbit (clown animal hybride).

Chaque ID doit recevoir une fiche individuelle de silhouette, palette, matière, expression, personnalité, garde, portrait, provenance, gameplay et QA avant production. Les références restent à vérifier. Aucun runtime modifié.
