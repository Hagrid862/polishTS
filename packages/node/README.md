# @polishts/node

Uruchamia pliki `.plts` bezpośrednio w Node.js (>= 22.15) i daje polskie API dla plików, ścieżek, konsoli i HTTP.

```sh
pltsn serwer.plts
pltsn --obserwuj serwer.plts   # ponowne uruchomienie po zmianach (skrót: -w)
# albo
node --import @polishts/node/register serwer.plts
```

```ts
importuj { utwórzSerwer, konsola } z "@polishts/node";

utwórzSerwer((żądanie, odpowiedź) => odpowiedź.json({ cześć: żądanie.adres.pathname }))
  .nasłuchuj(3000, () => konsola.wypisz("Działa na :3000"));
```

Eksporty: `pliki`, `ścieżki`, `konsola`, `proces`, `śpij`, `utwórzSerwer`.
Ładowarka nie sprawdza typów; do tego użyj `pltsc` albo `plts --projekt` i `tsc`.

## Komunikaty po polsku

Nieobsłużone błędy najczęstszych rodzajów (V8 i Node.js: `Nie można odczytać właściwości…`, `EADDRINUSE`, brakujący moduł) wypisywane są po polsku. `przetłumaczBłąd(błąd)` robi to samo dla błędów przechwyconych w `catch`. Nieznane komunikaty zostają bez zmian.

## Co zostaje po angielsku

- `Buffer`, `EventEmitter` i pozostałe wbudowane API Node.js: polskie nazwy daje `@polishts/wbudowane/node`, ta paczka ich nie dubluje.
- Nazwy narzucone przez Node.js w obiektach i opcjach (`req.url`, `statusCode`, `AbortSignal`) oraz kody błędów (`ENOENT`, `EADDRINUSE`).
- Polecenie nazywa się `pltsn`. Polskie nazwy mają flagi `--obserwuj` (`--watch`) i `--pomoc` (`--help`); pozostałe flagi Node.js przekazujesz po angielsku.
