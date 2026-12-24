# {{nazwa}}

API w Express napisane w [PolishTS](https://github.com/Hagrid862/polishTS), forku projektu
[ressca/polishTS](https://github.com/ressca/polishTS) autorstwa Mateusza Cichosza.

Wymaga Node.js 22.15 lub nowszego.

```sh
npm install
npm start           # http://localhost:3000/osoby
npm run dev         # restart po każdej zmianie
npm run typecheck   # pltsc
```

```sh
curl -X POST http://localhost:3000/osoby -H 'content-type: application/json' -d '{"imie":"Jan"}'
```
