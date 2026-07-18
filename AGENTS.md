# Takwijzer: vaste werk- en previewregels

Deze regels gelden voor al het verdere werk aan dit project.

## Actieve projectmap

- Werk uitsluitend in `C:\Users\barka\Documents\Codex\2026-07-16\is-da-nie\work\takwijzer-app`.
- `localhost:3000` moet altijd vanuit exact deze map gestart zijn.
- Start geen tweede ontwikkelserver als poort 3000 al in gebruik is.
- Bij verschil tussen preview en localhost: controleer eerst projectpad, actieve server, browserzoom, cache en viewport. Verander dan nog geen ontwerpcode.

## Verplichte visuele controle

- Beoordeel nooit alleen een kunstmatig geforceerde Codex-viewport.
- Controleer na iedere visuele wijziging zowel de natuurlijke localhost-viewport als `1440px`, `1672×941` en `1920×1080`.
- Reset een tijdelijke viewport altijd vóór oplevering en vernieuw daarna de zichtbare localhost-tab.
- Controleer steeds dat `scrollWidth` niet groter is dan `clientWidth`.
- De zichtbare `localhost:3000` is de eindcontrole; een losse screenshot of tijdelijke testviewport is niet leidend.
- Meld het expliciet als een afwijking door browserformaat of zoom komt, in plaats van die afwijking als ontwerpwijziging te behandelen.

## Hero-status

- De huidige desktophero is voorlopig vergrendeld.
- Wijzig de hero alleen wanneer de gebruiker dat onderdeel uitdrukkelijk ontgrendelt.
- Een kleine wijziging mag geen ongewenste aanpassing aan tekst, crop, fade, routesectie, navigatie of mobiel veroorzaken.
- Na een wijziging moet de bestaande goedgekeurde compositie op de natuurlijke localhost-viewport opnieuw worden gecontroleerd.

## Takwijzer responsive contract

- Ontwerp en beoordeel op browser-viewport, nooit op fysieke monitorinch.
- Test elke desktopwijziging bij 100% zoom op `1366×768`, `1440×900`, `1536×864`, `1920×900`, `1920×1080`, `2048×1024` en `2560×1440`.
- Sectieachtergronden zijn altijd full-width; alleen interne content gebruikt begrensde containers.
- Gebruik vloeiende CSS met duidelijke minimum- en maximumwaarden, zoals `clamp()`, `min()` en `max()`.
- Op `1920×900` moeten alle zes routekaarten zonder scrollen volledig zichtbaar zijn.
- De mobiele homepage onder `1024px` blijft een afzonderlijke layout en mag niet door desktopcorrecties veranderen.
- Keur nooit een visuele wijziging goed na controle op slechts één schermformaat.

### HERO IMAGE QUALITY CONTRACT

- Noem een afbeelding nooit high-resolution op basis van alleen haar pixelafmetingen; controleer ook de werkelijke visuele detailkwaliteit.
- Gebruik nooit een screenshot, chatpreview of thumbnail als productieasset. Gebruik altijd het originele gedownloade bronbestand.
- Controleer `naturalWidth`, `currentSrc`, weergegeven breedte en `devicePixelRatio`.
- Een rasterafbeelding mag nooit vanuit een te kleine geladen variant worden uitgerekt.
- Gebruik geen blur, `backdrop-filter` of lage opacity op de scherpe hero-afbeelding.
- Controleer bij iedere hero-wijziging de letters en houtstructuur van de wegwijzer op 100% zoom.
- Controleer de hero minimaal op 1440, 1920, 2048 en 2560 pixels breed.
- Behoud één productieafbeeldingslaag.
- Een kleurgradient mag de afbeeldingsdetails rechts niet verzachten.
- Als de bronasset onvoldoende detail bevat, stop en vraag om een betere bron. Verberg dit nooit met CSS of kunstmatige opschaling.
