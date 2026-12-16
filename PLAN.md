1. Cíl: Arkádová VR hra, ve které hráč jako holub na městském chodníku sbírá za 45 sekund odhozené nedopalky cigaret (vajgly) a získává body.
2. Scéna: Městská ulice (`#87b5d6`) s obřím obrubníkem na dosah ruky (`0 0.225 -0.55`), lavičkou vlevo (`-1.35 0.65 -0.7`), košem vpravo (`1.25 0.55 -0.75`), 8 vajgly na obrubníku (`y = 0.475`), tlačítkem Nová hra (`0.72 0.475 -0.35`) a cedulí se skóre (`0 1.25 -1.15`).
3. Interakce: Hráč do vajglu klovne prstem, chytí ho rukou nebo na něj namíří paprskem a štípne (na PC klikne myší). Vajgl zmizí, ozve se holubí zvuk, přičtou se body (+1 nebo +3) a po chvíli se vajgl objeví na novém místě.
4. Komponenty:
   - `holub-hra`: Připojí ke kameře hráče 3D model holubího zobáku.
   - `vajgl`: Zpracuje sebrání nedopalku, přehraje zvuk „vrků“, animuje klovnutí, přičte body a přesune vajgl na novou pozici.
   - `restart-hry`: Vynuluje skóre i 45sekundový odpočet pro novou hru.
5. Kroky implementace:
   1. Vytvořit městský obrubník, rekvizity, ceduli a 8 složených modelů vajglů v `index.html`.
   2. Přidat komponentu `holub-hra` pro zobrazení zobáku před kamerou v `js/main.js`.
   3. Implementovat komponentu `vajgl` s odpočtem 45 s, syntézou zvuku a náhodným přemístěním.
   4. Implementovat komponentu `restart-hry` napojenou na tlačítko `tlacitko`.
6. Předpoklady: Zvuky se generují synteticky přes Web Audio API, v brýlích funguje dotyk, uchopení i paprsek ruky, na PC kliknutí myší.
7. Mimo rozsah: Létání nad městem, pohybující se chodci a ukládání žebříčku nejlepších skóre.
