# @polishts/zustand

[zustand](https://github.com/pmndrs/zustand) z polskimi nazwami. Magazyn i middleware to te z zustanda, typy też.

```bash
npm install @polishts/zustand zustand react
```

```tsx
importuj { utwórzMagazyn } z "@polishts/zustand";

interfejs Licznik { licznik: liczba; zwiększ: () => nic }

stała useLicznik = utwórzMagazyn<Licznik>()((ustaw) => ({
  licznik: 0,
  zwiększ: () => ustaw((stan) => ({ licznik: stan.licznik + 1 })),
}));

eksportuj funkcja Przycisk() {
  stała licznik = useLicznik((stan) => stan.licznik);
  zwróć <button onClick={useLicznik.pobierzStan().zwiększ}>{licznik}</button>;
}
```

| PolishTS | zustand |
|---|---|
| `utwórzMagazyn` | `create` |
| `utwórzMagazynBezReacta` | `createStore` |
| `useMagazyn` | `useStore` |
| `usePłytkiePorównanie` | `useShallow` |
| `porównajPłytko` | `shallow` |
| `.pobierzStan()` | `.getState()` |
| `.pobierzStanPoczątkowy()` | `.getInitialState()` |
| `.ustawStan()` | `.setState()` |
| `.subskrybuj()` | `.subscribe()` |
| `utrwalaj` | `persist` |
| `utwórzMagazynJson` | `createJSONStorage` |
| `narzędziaDeweloperskie` | `devtools` |
| `subskrypcjaZWyborem` | `subscribeWithSelector` |
| `połączStan` | `combine` |
| `reduktor` | `redux` |

Angielskie metody nadal działają. Opcje middleware'u (`name`, `storage`) zachowują nazwy z biblioteki. `immer` importuj bezpośrednio z `zustand/middleware/immer`.

Uruchomienie: `pltsn plik.pltsx` z paczki `@polishts/node`.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 27 z 27 nazw publicznego API (mierzone: `zustand`, `zustand/middleware`, `StoreApi`, `typy zustand`, `typy zustand/middleware`). Składowe liczone są po nazwie, a powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `zustand` | 3 | 0 | 3 |
| `zustand/middleware` | 7 | 0 | 7 |
| `StoreApi` | 4 | 0 | 4 |
| `typy zustand` | 7 | 0 | 7 |
| `typy zustand/middleware` | 6 | 0 | 6 |

- Opcje middleware (`name`, `storage`, `partialize`) zostają po angielsku.
<!-- /po-angielsku -->
