# 1. Cíl

Vytvořit jednoduchý interaktivní VR beat pad ve stylu tmavého cyberpunkového studia. Hráč může ovládat šest barevných padů, poslouchat syntetické tóny a sledovat poslední zahraný tón a počitadlo úderů. Funkce jsou navrženy pro Meta Quest 3 i simulaci myší na PC.

# 2. Scéna

- Tmavě modrofialové pozadí a tmavě šedá podlaha.
- Nakloněný černý stůl před hráčem přibližně na souřadnicích `0 0.75 -0.8`, výška pasu.
- Šest padů 6 × 1, rozmístěných na stole; neutrální barvy: azurová, purpurová, limetková, oranžová, žlutá a modrá.
- 3D text nad stolem přibližně na `0 1.35 -0.95`, zobrazující poslední tón a počet úderů.
- Resetovací tlačítko vedle padů přibližně na `0.45 0.82 -0.55`.

# 3. Interakce

- Hráč se dotkne padů prstem; na PC kliknutím myši.
- Paprskem ruky může pad a resetovací tlačítko stisknout štípnutím.
- Pád se krátce promáčkne dolů, rozsvítí se jasně a přehraje vlastní syntetický tón.
- Každý stisk zvýší počitadlo a aktualizuje text posledního tónu.
- Reset tlačítko nastaví počitadlo na nulu a vrátí text do výchozího stavu.

# 4. Komponenty

- `beat-pad`: zpracuje dotyk, štípnutí nebo klik, vizuálně stiskne pad a vyhodnotí zahraný tón.
- `beat-audio`: vytvoří jednoduchý Web Audio tón pro jednotlivý pad a ošetří první uživatelskou aktivaci zvuku.
- `beat-display`: aktualizuje 3D text posledního tónu a počitadla úderů.
- `beat-reset`: resetuje počet úderů a text za použití tlačítkového chování.

# 5. Kroky implementace

1. Doplnit tmavou podlahu, stůl, displej a základní rozložení 6 padů do části `SCÉNA`.
2. Přidat šest padů s `tlacitko`, neonovými barvami a připravenými parametry tónu.
3. Implementovat komponenty Web Audio, vizuální odezvu a aktualizaci 3D displeje.
4. Přidat resetovací tlačítko vedle padů a propojit jeho událost s resetem stavu.
5. Zkontrolovat výšky, vzdálenosti a čitelnost textů podle pravidel projektu.

# 6. Předpoklady

- Tóny budou rozdílné syntetické noty C4–A4 bez hudebních vzorků.
- Posun stisku padů bude přibližně 1–2 cm dole a trvat krátkou dobu.
- Počítadlo bude celé od nuly bez časového limitu, ukládání nebo skóre.
- Zvuk začne fungovat při prvním interaktivním stisku hráče.

# 7. Mimo rozsah

- Nahrávání, sekvencer, loop, změna tempa, beatmaker timeline a ukládání setů.
- Konfigurace zvuku, vlastní vzorky, více stupnic nebo vlastní 3D modely.
