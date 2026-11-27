// Dag 8: visa tillstånden i sidan.

import { tolkaVaderkod } from "./api";
import type { Vader } from "./typer";

type Alternativ<K extends { typ: "klar" }> = {
  vidForsokIgen: () => void;
  visaKlar: (container: HTMLElement, tillstand: K) => void;
};

// Skriver ut rätt sak i container beroende på tillstånd.
//   { typ: "laddar" }                 -> <p class="laddar" role="status">Laddar...</p>
//   { typ: "tomt" }                   -> <p class="tom" role="status">Inga rätter hittades.</p>
//   { typ: "fel", meddelande }        -> <div class="fel" role="alert"> med en <p> (texten "Något gick fel: " + meddelandet),
//                                        följd av en <button type="button" class="forsok-igen">Försök igen</button>.
//                                        Klick på knappen anropar alternativ.vidForsokIgen?.().
//   { typ: "klar", ... }              -> tömmer container och anropar alternativ.visaKlar?.(container, tillstand)
// Töm alltid container först (replaceChildren). Använd textContent, aldrig innerHTML.
export function visaTillstand<K extends { typ: "klar" }>(container: HTMLElement, tillstand: { typ: "laddar" } | { typ: "tomt" } | { typ: "fel"; meddelande: string } | K, alternativ: Partial<Alternativ<K>>): void {
  const retryHarFokus = container.querySelector(".forsok-igen") === document.activeElement;
  container.replaceChildren();
  switch (tillstand.typ) {
    case "laddar": {
      const pLaddar = document.createElement("p");
      pLaddar.className = "laddar";
      pLaddar.setAttribute("role", "status");
      pLaddar.textContent = "Laddar...";
      if (retryHarFokus) {
        pLaddar.tabIndex = -1;
      }
      container.appendChild(pLaddar);
      if (retryHarFokus) {
        pLaddar.focus();
      }
      break;
    }
    case "tomt": {
      const pTom = document.createElement("p");
      pTom.className = "tom";
      pTom.setAttribute("role", "status");
      pTom.textContent = "Inga rätter hittades.";
      container.appendChild(pTom);
      break;
    }
    case "fel": {
      const divFel = document.createElement("div");
      divFel.className = "fel";
      divFel.setAttribute("role", "alert");
      const pFel = document.createElement("p");
      pFel.textContent = "Något gick fel: " + tillstand.meddelande;
      divFel.appendChild(pFel);

      const knapp = document.createElement("button");
      knapp.type = "button";
      knapp.className = "forsok-igen";
      knapp.textContent = "Försök igen";
      knapp.addEventListener("click", () => alternativ.vidForsokIgen?.());
      container.appendChild(divFel);
      container.appendChild(knapp);
      break;
    }
    case "klar":
      alternativ.visaKlar?.(container, tillstand);
      break;
  }
}

// Skriver vädret i container som en <p class="vader-rad">, till exempel:
//   "Stockholm: 8.4 °C, mest klart eller molnigt, vind 14.2 km/h"
// vader är { temperatur, vindhastighet, kod }. Använd tolkaVaderkod.
export function visaVader(container: HTMLElement, stad: string, vader: Vader): void {
  const p = document.createElement("p");
  p.className = "vader-rad";
  p.textContent = `${stad}: ${vader.temperatur} °C, ${tolkaVaderkod(vader.kod)}, vind ${vader.vindhastighet} km/h`;
  container.replaceChildren(p);
}
