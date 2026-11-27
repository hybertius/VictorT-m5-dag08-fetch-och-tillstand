# Uppgiftsanteckningar

Arbetsanteckningar medan vi går igenom uppgiften.

## Steg 1: Setup och data

- Repot är redan klonat som en fork. `origin` pekar på forken och `upstream` på kursrepot, så vi behövde inte forka eller klona det igen.
- Beroendena är redan installerade. Vites utvecklingsserver kör på `http://localhost:5173/`.
- Sidan laddas, men meny- och väderfälten är tomma eftersom deras laddningsfunktioner fortfarande är TODO.
- [`meny.json`](../data/meny.json) innehåller en JSON-array med 10 rätter. JSON beskriver data; det innehåller inte körbar JavaScript-kod, kommentarer eller värden som `undefined`. Egenskapsnamn och strängar skrivs med dubbla citationstecken.
- Det enda konsolfel som hittills synts i webbläsaren är en 404 för en saknad favicon. Det felet hör inte till uppgiften.

### Frågan bakom steg 1

JSON är ett strikt textformat för data, inte körbar JavaScript. JSON kräver dubbla citationstecken runt egenskapsnamn och strängar och tillåter inte funktioner, `undefined`, kommentarer eller uttryck. När JSON parsas blir den till vanliga JavaScript-arrayer och objekt.

Den större frågan i uppgiften är hur en sida som hämtar data kan fortsätta fungera begripligt när nätverket, serverns svar eller datans format inte blir som förväntat.

## Steg 2: Tester med falsk fetch

- [`tests.ts`](../src/tests.ts) körs i webbläsaren på `http://localhost:5173/tests.html`.
- `falskFetch` sparar de anropade URL:erna och returnerar kontrollerade JSON-svar och statuskoder. `fetchUtanNat` kastar ett fel för att simulera ett nätverksfel. Då blir testerna repeterbara och oberoende av internetanslutning.
- En falsk fetch gör det möjligt att testa kontrollerat och upprepat: vi kan välja lyckade svar, serverfel, oväntat dataformat och nätverksfel utan att vara beroende av ett riktigt nätverk eller API. Riktiga fetch-anrop behövs fortfarande för att kontrollera integrationen manuellt, men de passar sämre i automatiserade tester eftersom svaren kan variera eller utebli.
- Utgångsläge: **3 av 27 tester är gröna**. `laddaData` fungerar; de flesta API- och UI-tester misslyckas eftersom implementationerna fortfarande är TODO.
- Efter implementationen av `hamtaJson` och `hamtaMeny`: **11 av 27 tester är gröna**. Alla åtta tester för dessa två funktioner passerar.
- Efter implementationen av `hamtaVader` och `tolkaVaderkod`: **21 av 27 tester är gröna**. Alla tester för API-funktionerna passerar. Typecheck har inga fel i `api.ts`; de kvarvarande felen gäller de ännu oimplementerade UI-typerna och testerna som använder dem.
- Två tester för renderaren ger falskt positivt resultat: testet `visaTillstand: fel skriver text, inte HTML` kontrollerar bara att det inte finns någon `img`, och testet `visaTillstand: tömmer alltid containern först` kontrollerar bara att ett barn finns kvar. Båda passerar trots att renderaren ännu inte gör någonting.
- Vi lämnar `tests.ts` orörd, enligt uppgiftens instruktion. De två falskt positiva resultaten är noterade här inför en eventuell framtida uppdatering av testmaterialet.

## Steg 6: UI-tillstånd

- `visaTillstand` visar laddning, tomt, fel och klart med DOM-element och `textContent`.
- Felmeddelandet är ett separat `role="alert"` från knappen *Försök igen*. När knappen används flyttas fokus till den nya laddningstexten.
- `visaVader` ersätter tidigare väderresultat så att gamla resultat inte staplas.
- Efter implementationen: **27 av 27 tester är gröna**, och `npm run typecheck` passerar.

## Steg 7: Koppling i `main.ts`

- Menyn och vädret kopplas till sina respektive tillståndsfunktioner. Väderformuläret stoppar sidans vanliga submit och hämtar väder för vald stad.
- Menyrubriken med antal rätter är en artig live-region. Efter ett nytt försök flyttas fokus vidare till resultatet eller nästa relevanta knapp.
- Webbläsartest: 10 rätter visas, filtret *Lunch* visar 3 och Göteborgs väder hämtas efter stadsbyte.
- Efter implementationen: **27 av 27 tester är gröna**, och `npm run typecheck` passerar.

## Nästa steg

Steg 3–7 är klara. Nästa steg är steg 8: prova sidan offline, med långsam anslutning, med en felaktig menypath och med en tom meny.

**Antecknat av Victor och Luna the Threadkeeper (AI-assistent)**
