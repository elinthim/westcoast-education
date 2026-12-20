# Westcoast Education
Kursplattform för Westcoast Education byggd med vanilla JavaScript, HTML och CSS.

En proof of concept för Westcoast Educations nya kursplattform, byggd med **vanilla JavaScript** (ES-moduler), HTML och CSS – utan ramverk och utan byggsteg.

🔗 **Live:** https://elinthim.github.io/westcoast-education/

## Funktioner

### Steg 1 – Proof of Concept
- Startsida med populära kurser och kommande kursstarter
- Kurslista med sök och filter på kursform och område
- Kursdetaljer: titel, kursnummer, antal dagar, klassrum/distans, bild, datum och pris
- Inloggning och registrering – bokning kräver inloggning
- Bokning med namn, faktureringsadress, e-post och mobilnummer (förifyllt från kontot)

### Steg 2 – Administrationsverktyg
- Lägg till kurs (titel, kursnummer, antal dagar, kostnad + valfritt datum, område och kursform)
- Se vilka kunder som bokat varje kurs

## Kom igång

Appen använder ES-moduler och måste köras via en webbserver:
- **VS Code:** högerklicka på `index.html` → *Open with Live Server*
- eller öppna live-länken ovan

### Testkonton

| Roll  | E-post             | Lösenord |
|-------|--------------------|----------|
| Admin | admin@westcoast.se | admin123 |
| Kund  | anna@example.com   | anna123  |

## Data

All startdata finns som **JavaScript-arrayer** i `js/data/` (`courses.js`, `users.js`, `bookings.js`). Första gången kopieras de till `localStorage` så att nya kurser, konton och bokningar finns kvar mellan sidbyten. Inloggningen sparas i `sessionStorage`.

> Proof of concept utan backend – lösenord lagras därför i klartext.

## Struktur

```
js/
├── data/        Startdata som JavaScript-arrayer
├── lib/         Hjälpfunktioner (DOM, lagring, formatering, inloggningskontroll)
├── services/    Datalogik: kurser, bokningar, inloggning
├── components/  Återanvändbara delar: header/footer, kurskort, kalender
└── pages/       Ett skript per sida
```

## Principer

- **DRY:** header/footer, kurskort, formatering och formulärhantering finns på ett ställe och återanvänds på flera sidor.
- **KISS:** inga ramverk, inget byggsteg, native HTML-validering och `<details>` där det räcker.
- **Clean Code:** beskrivande namn, små funktioner med ett ansvar, tydlig uppdelning data → services → komponenter → sidor och konstanter i stället för magiska strängar. DOM byggs med `createElement` i stället för `innerHTML`, så att användarinmatning aldrig tolkas som HTML.