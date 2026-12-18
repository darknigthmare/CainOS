# EP01 — Vague 06 : triples hors noyau

166650 combinaisons uniques C(101,3). Registre compact exhaustif, non dessiné. Avec les 84 triples du noyau, 3636 à deux parents du noyau et 45450 à un parent du noyau : 215820 triples. Les groupes sont disjoints par nombre de parents du noyau. Total principal : 110 roues + 5995 doubles + 215820 triples = 221925.

## Générateur reproductible
```js
const other = ["abel","abigailbrooks","abigailfriendone","abigailfriendtwo","abstractedjax","abstractedkaufmo","abstractedqueenie","abstractedribbit","additionalvoices","angel","aquaticabstraction","baronmildenhall","barrelmonkey","bestchildren","bizco","blueai","bonepastor","bulbcreature","candyguardblue","candyguardcyan","candyguardpurple","cellarabstraction","cerealmannequin","chad","chineseroomnpc","committeemember","cookiebutterfly","creditsfish","destinybest","disappearingguy","eviljax","evilkinger","evilorbsman","evilpomni","evilragatha","evilzooble","floatingworm","fourthcrocodile","fudge","ghostly","giantcentipede","gloinkcrescent","gloinkcube","gloinkpin","gloinkpyramid","gloinkqueen","gloinkround","gloinkstar","grantbest","gummigoo","gummyelephant","gummyworm","healingbutterfly","horrorghost","horrormonster","jaxfather","jaxmindcomic","jaxmindtrapped","jaxmindviolent","jaxmother","jeffery","laughingshadows","leeroymateo","liarfish","loolilalu","magentamannequin","mannequin","marthamildenhall","max","mildenhallsouls","ming","moon","orangemannequin","orbsman","originalabstractedgangle","originalabstractedkinger","originalabstractedpomni","originalabstractedragatha","originalabstractedzooble","oyster","peekingmannequin","pinkcyclops","queenie","ragathamothershadow","rattie","redmannequin","ribbit","rileyverselis","scratch","shrimpnpc","spike","spudsycustomer","stupidburgermannequin","sun","suzieackerman","themachine","truthtellerfish","wormo","yellowclown","yellowmannequin","zoeyraghavan"];
function* wave06() {
  for(let i=0;i<other.length;i++)
    for(let j=i+1;j<other.length;j++)
      for(let k=j+1;k<other.length;k++)
        yield [other[i],other[j],other[k]].join("+");
}
```
Contrôle lors de la rédaction : 101 IDs parents uniques triés, 166650 IDs triples uniques. Aucun test moteur.

## Direction artistique
Choisir silhouette, matière et expression parmi les trois parents selon la lisibilité, indépendamment de l'ordre des IDs. Une seule anatomie, trois contributions identifiables, aucun collage. Les projections conservent le moniteur si aucun corps sourcé ; les abstractions conservent leur masse et leurs yeux. Les formes d'une même identité sont signalées. Les roues ne sont pas incluses automatiquement.

| Famille | Exemple original | Direction |
| --- | --- | --- |
| Anciens résidents | Scratch/Ribbit/Wormo | Jouet animal élastique à segments |
| Candy Canyon | Gummigoo/Max/Chad | Caïman gommeux à silhouette unifiée |
| Manoir | Baron/Martha/Ghostly | Marionnette aristocratique spectrale |
| Géométrie | Gloink Star/Cube/Pyramid | Assemblage géométrique à centre unique |
| Astres | Sun/Moon/Blue AI | Avatar orbital numérique |
| Créatures | Oyster/Cookie Butterfly/Healing Butterfly | Coquille et ailes articulées |
| Abstractions | Abstracted Jax/Queenie/Ribbit | Masse noire, trois motifs distinctifs |
| Projections | Abigail Friend One/Two/Best Children | Moniteur à trois motifs visuels, pas de corps inventé |
| Rivaux | Evil Jax/Evil Kinger/Evil Zooble | Avatar antagoniste modulaire royal |

## Suite du catalogue
Les variantes Wheel Fusion et Abstracted Fusion sont des modificateurs distincts, pas des nouveaux parents automatiques. Une fusion ratée ou un boss est une adaptation sélectionnée, non une multiplication systématique. Prioriser références EP01, casting principal, anciens résidents puis PNJ et invités. Chaque variante engagée reçoit une fiche individuelle, portrait, garde, revue, intégration et QA. Ne pas charger le registre entier au démarrage ni exposer les entrées non produites comme jouables.

Statut : registre complet au niveau combinatoire ; aucun design individuel finalisé, aucun asset, aucun runtime modifié.
