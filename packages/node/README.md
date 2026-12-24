# @polishts/node

Uruchamia pliki `.plts` bezpośrednio w Node.js (>= 22.15) i daje polskie API dla plików, ścieżek, konsoli i HTTP.

```sh
pltsn serwer.plts
# albo
node --import @polishts/node/register serwer.plts
```

```ts
importuj { utwórzSerwer, konsola } z "@polishts/node";

utwórzSerwer((żądanie, odpowiedź) => odpowiedź.json({ cześć: żądanie.adres.pathname }))
  .listen(3000, () => konsola.wypisz("Działa na :3000"));
```

Eksporty: `pliki`, `ścieżki`, `konsola`, `proces`, `śpij`, `utwórzSerwer`.
Ładowarka nie sprawdza typów; do tego użyj `plts --project` i `tsc`.
