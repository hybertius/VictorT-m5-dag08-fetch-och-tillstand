# Anteckningar

1. JSON och JavaScript-objekt: samma slags värden efter parsning, men JSON har ett striktare format före parsning.

2. En falsk fetch låter oss kontrollera svaret: testerna förblir snabba och upprepbara, fungerar utan internet och kan pålitligt simulera 404:or, serverfel, dåliga data eller nätverksfel.

3. Tillgänglighet: Ett `role="alert"` ska bara innehålla felmeddelandet; knappen *Försök igen* ligger bredvid. När knappen aktiveras flyttas fokus till den nya "Laddar..."-texten i stället för att fokus försvinner med knappen. Detta berör WCAG 4.1.3 AA (Statusmeddelanden) och 2.4.3 A (Fokusordning).

4. Dynamiskt innehåll: Menyantalet annonseras via `aria-live="polite"` på rubriken när menyn laddas eller filtreras. Efter ett nytt försök flyttas fokus vidare till ett relevant resultat eller nästa åtgärd, så att det inte försvinner när tillståndet byts. Detta berör WCAG 4.1.3 AA (Statusmeddelanden) och 2.4.3 A (Fokusordning).
