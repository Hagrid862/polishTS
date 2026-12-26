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

Angielskie nazwy nadal działają i mają pierwszeństwo. `immer` importuj bezpośrednio z `zustand/middleware/immer`.

## Opcje po polsku

```ts
stała useKoszyk = utwórzMagazyn<Koszyk>()(
  narzędziaDeweloperskie(
    utrwalaj((ustaw) => ({ sztuki: 0 }), {
      nazwa: "koszyk",
      wersja: 1,
      wybierzZapisywane: (stan) => ({ sztuki: stan.sztuki }),
    }),
    { nazwa: "sklep", włączone: prawda },
  ),
);
```

| Funkcja | PolishTS | zustand |
|---|---|---|
| `utrwalaj` | `nazwa`, `schowek`, `wersja`, `wybierzZapisywane` | `name`, `storage`, `version`, `partialize` |
| `utrwalaj` | `przyNawadnianiu`, `pomińNawodnienie`, `migruj`, `scal` | `onRehydrateStorage`, `skipHydration`, `migrate`, `merge` |
| `utwórzMagazynJson` | `funkcjaOdtwarzająca`, `funkcjaZamieniająca` | `reviver`, `replacer` |
| schowek (zwykły obiekt) | `pobierz`, `ustaw`, `skasuj` | `getItem`, `setItem`, `removeItem` |
| `narzędziaDeweloperskie` | `nazwa`, `włączone`, `typAkcjiAnonimowej`, `nazwaMagazynu`, `kreatoryAkcji` | `name`, `enabled`, `anonymousActionType`, `store`, `actionCreators` |

W magazynach z `utwórzMagazyn` i `utwórzMagazynBezReacta` także `magazyn.persist` i `magazyn.devtools` mają polskie metody:

| PolishTS | zustand |
|---|---|
| `persist.nawodnijPonownie()` | `persist.rehydrate()` |
| `persist.ustawOpcje()`, `persist.pobierzOpcje()` | `persist.setOptions()`, `persist.getOptions()` |
| `persist.wyczyśćSchowek()` | `persist.clearStorage()` |
| `persist.czyNawodniono()` | `persist.hasHydrated()` |
| `persist.przyNawadnianiu()`, `persist.poNawodnieniu()` | `persist.onHydrate()`, `persist.onFinishHydration()` |
| `devtools.posprzątaj()` | `devtools.cleanup()` |

Uruchomienie: `pltsn plik.pltsx` z paczki `@polishts/node`.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 47 z 47 nazw publicznego API (mierzone: `zustand`, `zustand/middleware`, `StoreApi`, `typy zustand`, `typy zustand/middleware`, `opcje i wyniki zustand`, `opcje i wyniki zustand/middleware`). Składowe, klucze opcji i pola wyników liczone są po nazwie; powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `zustand` | 3 | 0 | 3 |
| `zustand/middleware` | 7 | 0 | 7 |
| `StoreApi` | 4 | 0 | 4 |
| `typy zustand` | 7 | 0 | 7 |
| `typy zustand/middleware` | 6 | 0 | 6 |
| `opcje i wyniki zustand` | 3 | 0 | 3 |
| `opcje i wyniki zustand/middleware` | 17 | 0 | 17 |

- Polskie metody `magazyn.persist` i `magazyn.devtools` są tylko w magazynach z `utwórzMagazyn` i `utwórzMagazynBezReacta`; licznik ich nie mierzy.
<!-- /po-angielsku -->
