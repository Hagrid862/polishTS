# {{nazwa}}

API w Express napisane w [PolishTS](https://github.com/Hagrid862/polishTS), forku projektu
[ressca/polishTS](https://github.com/ressca/polishTS) autorstwa Mateusza Cichosza.

Wymaga Node.js 22.15 lub nowszego.

```sh
npm install
npm run uruchom     # http://localhost:3000/osoby
npm run rozwój      # ponowne uruchomienie po każdej zmianie
npm run sprawdź     # sprawdzenie typów (pltsc)
```

Zwyczajowe `npm start` i `npm run dev` robią to samo co `uruchom` i `rozwój`.

```sh
curl -X POST http://localhost:3000/osoby -H 'content-type: application/json' -d '{"imie":"Jan"}'
```
