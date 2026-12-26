# @polishts/next

Next.js (App Router) w PolishTS: strony, układy i trasy w `.pltsx`, moduły w `.plts`. Działa z Turbopackiem i webpackiem.
Wymaga Next.js 15.3 lub nowszego (testowane na 16.5).

## Konfiguracja

```js
// next.config.mjs
import { zPolishTS } from '@polishts/next';

export default zPolishTS({
  // zwykłe opcje Next.js
});
```

`zPolishTS` przyjmuje obiekt albo funkcję konfiguracyjną. Dodaje rozszerzenia do `pageExtensions`, loader dla obu bundlerów i rozpoznawanie importów bez rozszerzenia. Twoje ustawienia `webpack` i `turbopack` zostają.

## Strony i trasy

```ts
// app/page.pltsx
domyślny_eksport funkcja Strona() {
  zwróć <h1>Cześć</h1>;
}
```

```ts
// app/api/osoby/route.plts
importuj { nieZnaleziono, odpowiedźJson, zapytanie } z "@polishts/next/serwer";

eksportuj funkcja GET(żądanie: Request) {
  stała imie = zapytanie(żądanie).get("imie");
  jeżeli (nie imie) nieZnaleziono();
  zwróć odpowiedźJson({ imie });
}
```

Nazwy, których oczekuje Next (`GET`, `metadata`, `dynamic` itd.), zostają po angielsku. Eksport domyślny piszemy jako `domyślny_eksport`, bez `eksportuj`.

## `@polishts/next/serwer`

| Funkcja | Działanie |
|---|---|
| `odpowiedźJson(dane, { status, nagłówki })` | `NextResponse.json` |
| `odpowiedźTekst(treść, opcje)`, `pustaOdpowiedź(status)` | odpowiedź tekstowa i pusta (204) |
| `zapytanie(żądanie)`, `treśćJson(żądanie)` | parametry adresu i treść JSON |
| `przekieruj(adres)`, `przekierujNaStałe(adres)` | `redirect` (307), `permanentRedirect` (308) |
| `nieZnaleziono()` | `notFound` (404) |

## `'use client'` i `'use server'`

Dyrektywy zapisujemy jak w TypeScripcie, na początku pliku. Akcje serwerowe (`'use server'`) w `.plts` działają w obu bundlerach.

**Ograniczenie Turbopacka:** komponent serwerowy nie może importować wprost pliku `.pltsx` z `'use client'`. Budowanie kończy się błędem `Can't resolve './Licznik.pltsx.jsx'`. Potrzebna jest mała granica w zwykłym pliku `.jsx`:

```js
// app/Granica.jsx
'use client';
export { default } from './Licznik.pltsx';
```

Drugie wyjście to `next build --webpack` i `next dev --webpack`, gdzie granica nie jest potrzebna. Importy między komponentami klienckimi działają bez dodatków.

## Pozostałe ograniczenia

- `next build` nie sprawdza typów w plikach `.plts(x)`.
- Plik `.ts(x)`, który importuje `.plts(x)`, potrzebuje deklaracji, np. `declare module '*.pltsx';`.
- Nie testowano: Pages Router, `proxy`/`middleware` w `.plts` ani `runtime = 'edge'`. W webpacku Next odczytuje część tej konfiguracji z surowego źródła, którego nie rozumie.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 31 z 31 nazw publicznego API (mierzone: `next/navigation`, `next/server`, `typy next/navigation`, `typy next/server`). Składowe liczone są po nazwie, a powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `next/navigation` | 17 | 0 | 17 |
| `next/server` | 9 | 0 | 9 |
| `typy next/navigation` | 0 | 0 | 0 |
| `typy next/server` | 5 | 0 | 5 |

- Eksporty, których nazw szuka Next (`GET`, `metadata`, `dynamic`, `generateStaticParams`), muszą zostać po angielsku.
<!-- /po-angielsku -->
