# Anteckningar

1. JSON och JavaScript-objekt: samma slags värden efter parsning, men JSON har ett striktare format före parsning.

2. En falsk fetch låter oss kontrollera svaret: testerna förblir snabba och upprepbara, fungerar utan internet och kan pålitligt simulera 404:or, serverfel, dåliga data eller nätverksfel.

3. Tillgänglighet: Ett `role="alert"` ska bara innehålla felmeddelandet; knappen *Försök igen* ligger bredvid. När knappen aktiveras flyttas fokus till den nya "Laddar..."-texten i stället för att fokus försvinner med knappen. Detta berör WCAG 4.1.3 AA (Statusmeddelanden) och 2.4.3 A (Fokusordning).

4. Dynamiskt innehåll: Menyantalet annonseras via `aria-live="polite"` på rubriken när menyn laddas eller filtreras. Efter ett nytt försök flyttas fokus vidare till ett relevant resultat eller nästa åtgärd, så att det inte försvinner när tillståndet byts. Detta berör WCAG 4.1.3 AA (Statusmeddelanden) och 2.4.3 A (Fokusordning).

5. DevTools Offline: Vid omladdning offline visade webbläsaren själv att internet var frånkopplat; kafésidan hann inte visa sitt eget tillstånd. När sidan laddades online och väderformuläret skickades efter att Offline aktiverats, visade appen sin röda felruta under väderknappen med texten `Något gick fel: Kunde inte nå servern. Kontrollera din anslutning.`. När nätet återställdes fungerade *Försök igen* och vädret visades.

6. Slow 3G: Efter omladdning visades "Laddar..." en kort stund innan menyn och vädret kom fram. I den interna utvecklingsmiljön blir väntan kort, men tillståndet syns.

7. Saknad JSON-fil i Vite: För `data/finns-inte.json` returnerade Vites SPA-fallback `index.html` med status 200. Därför passerar `svar.ok`, men `svar.json()` misslyckas eftersom svaret börjar med `<!DOCTYPE html>`. UI:t visar då `Unexpected token '<'...` i stället för `Servern svarade 404`. `http://localhost:5173/api.ts` är också en fallback; den faktiska modulen ligger på `/src/api.ts`.

8. Giltig fil på samma sökväg: När `data/finns-inte.json` skapades som en giltig JSON-array med en rätt hämtades den och menyn visade `Testbulle`. Det bekräftar att felet berodde på den saknade sökvägen och Vites HTML-fallback. Efter försöket återställdes `hamtaMeny` till `data/meny.json` och testfilen togs bort.

9. JSON-array med ofullständiga rader: `meny2.json` använder `Return` med pris `0` som ett bokstavligt `return 0`-exempel; objekten saknar flera `Ratt`-fält. Eftersom svaret fortfarande är en array passerar `Array.isArray`-kontrollen och sidan visar två kort med saknade fält och 0 kr. Det visar att implementationen kontrollerar listan, inte varje `Ratt`-objekt; det här testet ger därför inte tillståndet *tomt*.

10. Tom meny utan att ändra originaldata: När `hamtaMeny` hämtade den giltiga JSON-arrayen `[]` från `meny2.json` visade sidan statusmeddelandet "Inga rätter hittades." Filen kan behållas som en pedagogisk testfixture medan `meny.json` lämnas orörd. Det är en undervisningsidé, inte teknisk isolering eller en lösning för produktionsmiljöer; eleverna kan experimentera utan att riskera originaldata eller behöva återställa repot. Hämtningen är nu återställd till `meny.json`, medan `meny2.json` behålls som fixture.

11. Reservdata och beroendeinjektion: `hamtaVader` tar emot `fetchFn` (standard är `fetch`) och skickar den vidare till `hamtaJson`. I reservläge väljs en lokal fixture utifrån URL:ens koordinater för Stockholm, Göteborg, Malmö eller Kiruna. Filerna har samma `current`-struktur som API-svaret, så URL-byggandet, JSON-hanteringen och fältmappningen i `hamtaVader` behöver inte ändras. Värdena är exempeldata, inte aktuella väderprognoser.

**Antecknat av Victor och Luna the Threadkeeper (AI-assistent)**
