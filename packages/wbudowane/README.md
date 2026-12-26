# @polishts/wbudowane

Polskie nazwy wbudowanych API JavaScriptu, DOM i Node.js. Plik jest generowany przez `generuj.ts`.

```ts
importuj { Tablica, Matematyka, Obietnica } z "@polishts/wbudowane";

stała liczby = Tablica.z([3, 1, 2]);
konsola.wypisz(liczby.posortowana().mapuj((x) => x * 2).połącz(", "));
```

(`konsola` też trzeba zaimportować: `importuj { konsola } z "@polishts/wbudowane"`.)

| Import | Co dodaje |
|---|---|
| `@polishts/wbudowane` | JavaScript: tablice, ciągi, liczby, obiekty, `Math`, `JSON`, `Promise`, `Map`/`Set`, `Date`, `RegExp`, błędy, konsola, timery, `URL` |
| `@polishts/wbudowane/dom` | to samo oraz DOM i polskie nazwy zdarzeń |
| `@polishts/wbudowane/node` | to samo oraz `EventEmitter` (z polskimi nazwami zdarzeń) i `Buffer`; pliki, ścieżki i proces są w `@polishts/node` |

## Jak to działa

Import dodaje do prototypów **niewyliczalne** akcesory: `tablica.mapuj` czyta `tablica.map` w chwili wywołania. `for…in`, `Object.keys` i `JSON.stringify` ich nie widzą, istniejąca właściwość o tej samej nazwie ma pierwszeństwo, a do `Object.prototype` nic nie trafia (metody obiektów są statyczne: `Obiekt.klucze(x)`).

Ograniczenia: aliasy nie istnieją w innym „realm” (`vm`, `iframe`); `length` funkcji nie dostaje polskiej nazwy; metoda dostępna dopiero w nowszym silniku (np. `Set.union`) ma alias, który tam, gdzie jej brak, zwraca `undefined`.

## Eksporty

`Tablica`, `Ciąg`, `Liczba`, `Logiczna`, `DużaLiczba`, `Symbole`, `Obiekt`, `Matematyka`, `Json`, `Obietnica`, `Mapa`, `Zbiór`, `SłabaMapa`, `SłabyZbiór`, `Data`, `Wyrażenie`, `Błąd`, `BłądTypu`, `BłądZakresu`, `BłądSkładni`, `BłądOdwołania`, `BłądURI`, `BłądZbiorczy`, `Funkcja`, `AdresURL`, `ParametryURL`, `Przerywacz`, `konsola`, `ustawLimitCzasu`, `wyczyśćLimitCzasu`, `ustawInterwał`, `wyczyśćInterwał`, `dodajMikrozadanie`, `sklonuj`, `pobierz` (`fetch`), `zakodujURI`, `odkodujURI`, `zakodujSkładnikURI`, `odkodujSkładnikURI`, `naBase64`, `zBase64`; z `/node`: `Emiter`, `Bufor`; z `/dom`: `dokument`, `okno`.

## Cała reszta: nazwy generowane

Poza tabelami poniżej (ręcznie dobranymi, mają pierwszeństwo) każda globalna nazwa JavaScriptu, DOM i Node.js oraz składowe obiektów dostają polską nazwę z plików `src/gen-*.ts`, które tworzy `tools/generuj-wbudowane.mjs` ze słowników `tools/globalne.json` i `tools/skladowe.json`:

- typy (`ElementBlokuHTML`, `DaneFormularza`…) są globalne i nie trzeba ich importować,
- wartości (`DaneFormularza`, `kryptografia`, `Refleksja`…) to niewyliczalne nazwy w `globalThis`, czytane na żywo z angielskich,
- składowe (`Refleksja.ma`…) to aliasy na prototypach i obiektach, jak w tabelach.

## Opcje i wyniki

Metody i konstruktory przyjmują polskie klucze opcji, a zwracane zwykłe obiekty mają polskie pola:

```ts
stała odpowiedź = oczekuj pobierz("/api", { metoda: "POST", treść: "a", nagłówki: { "x-a": "1" } });
stała cena = (1234.5).naCiągLokalny("pl-PL", { styl: "currency", waluta: "PLN" });
rzuć nowy Błąd("nie udało się", { przyczyna: błąd });
dla (stała trafienie spośród tekst.dopasujWszystkie(/\d+/g)) konsola.wypisz(trafienie.pozycjaDopasowania);
przycisk.dodajNasłuch("kliknięcie", (zdarzenie) => zdarzenie.pozycjaX, { raz: prawda });
```

Tak działają nazwy polskie: metoda pod polską nazwą (`naCiągLokalny`), konstruktor pod polską nazwą globalną (`ŻądanieHttp`, `Intl.FormatLiczby`) oraz eksporty `pobierz`, `sklonuj` i `Błąd`. Angielskie `fetch` czy `new Request` przyjmują tylko angielskie klucze. Kopia z przełożonymi kluczami powstaje wyłącznie ze zwykłego obiektu w miejscu opcji; dane (treść żądania, `JSON`, `sklonuj`) przechodzą bez zmian, a polskie pola wyników są niewyliczalne.

`dodajNasłuch("zmiana", …)` słucha `change` i `zmiana`, żeby własne zdarzenia o polskich nazwach nadal działały.

## Co zostaje po angielsku

- Nazwy przekazywane dosłownie: zapis JSON z WebAuthn, JWK i Web Push, konfiguracja GYP (`process.config`).
- To, co silnik lub język czyta po nazwie: `then`, `handleEvent`, `length` obiektu tablicopodobnego, operacje na zbiorach, kontekst dekoratorów, `import.meta`, `arguments` (zwykłe obiekty bez własnego prototypu).
- Pełna lista pól z powodami: `tools/zostaje.mjs` (klucz `wbudowane`); pilnuje jej `node tools/pokrycie.mjs wbudowane`.
- `require`, `module`, `exports`, `__dirname`, `__filename`: istnieją tylko w modułach CommonJS, nie w `globalThis`.
- Nazwy standardów takie same po polsku (np. `URL`, `JSON`, `CSS`, `status`).

## JavaScript

### `Array<T>`

`naCiąg` → `toString`, `naCiągLokalny` → `toLocaleString`, `długość` → `length`, `naPozycji` → `at`, `złącz` → `concat`, `kopiujWewnątrz` → `copyWithin`, `wypełnij` → `fill`, `znajdź` → `find`, `znajdźIndeks` → `findIndex`, `znajdźOstatni` → `findLast`, `znajdźOstatniIndeks` → `findLastIndex`, `ostatniIndeks` → `lastIndexOf`, `indeks` → `indexOf`, `zdejmij` → `pop`, `dodaj` → `push`, `odwróć` → `reverse`, `zdejmijPierwszy` → `shift`, `dodajNaPoczątek` → `unshift`, `wytnij` → `slice`, `sortuj` → `sort`, `zmodyfikuj` → `splice`, `zawiera` → `includes`, `połącz` → `join`, `klucze` → `keys`, `pary` → `entries`, `wartości` → `values`, `dlaKażdego` → `forEach`, `filtruj` → `filter`, `spłaszcz` → `flat`, `mapujISpłaszcz` → `flatMap`, `mapuj` → `map`, `każdy` → `every`, `któryś` → `some`, `zredukuj` → `reduce`, `zredukujOdPrawej` → `reduceRight`, `odwrócona` → `toReversed`, `posortowana` → `toSorted`, `zmodyfikowana` → `toSpliced`, `zZamienionym` → `with`.

### `TemplateStringsArray`

`surowe` → `raw`.

### `ArrayBufferView<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike>`

`bufor` → `buffer`, `długośćBajtów` → `byteLength`, `przesunięcieBajtów` → `byteOffset`.

### `GeneratorFunction`

`nazwa` → `name`, `długość` → `length`, `prototyp` → `prototype`.

### `AsyncGeneratorFunction`

`nazwa` → `name`, `długość` → `length`, `prototyp` → `prototype`.

### `ArrayConstructor`

`jestTablicą` → `isArray`, `z` → `from`, `zAsynchroniczne` → `fromAsync`, `zElementów` → `of`.

### `String`

`naCiąg` → `toString`, `naCiągLokalny` → `toLocaleString`, `wartość` → `valueOf`, `długość` → `length`, `naPozycji` → `at`, `znak` → `charAt`, `kodZnaku` → `charCodeAt`, `punktKodowy` → `codePointAt`, `złącz` → `concat`, `kończySięNa` → `endsWith`, `zaczynaSięOd` → `startsWith`, `zawiera` → `includes`, `indeks` → `indexOf`, `ostatniIndeks` → `lastIndexOf`, `jestPoprawny` → `isWellFormed`, `naPoprawny` → `toWellFormed`, `porównaj` → `localeCompare`, `dopasuj` → `match`, `dopasujWszystkie` → `matchAll`, `znormalizuj` → `normalize`, `dopełnijKoniec` → `padEnd`, `dopełnijPoczątek` → `padStart`, `powtórz` → `repeat`, `zastąp` → `replace`, `zastąpWszystkie` → `replaceAll`, `szukaj` → `search`, `wytnij` → `slice`, `podziel` → `split`, `podciąg` → `substring`, `przytnij` → `trim`, `przytnijPoczątek` → `trimStart`, `przytnijKoniec` → `trimEnd`, `naMałeLokalnie` → `toLocaleLowerCase`, `naWielkieLokalnie` → `toLocaleUpperCase`, `naMałe` → `toLowerCase`, `naWielkie` → `toUpperCase`.

### `StringConstructor`

`zKodówZnaków` → `fromCharCode`, `zPunktówKodowych` → `fromCodePoint`, `surowy` → `raw`.

### `Number`

`naCiąg` → `toString`, `naCiągLokalny` → `toLocaleString`, `wartość` → `valueOf`, `wykładniczo` → `toExponential`, `zMiejscami` → `toFixed`, `zPrecyzją` → `toPrecision`.

### `NumberConstructor`

`jestSkończona` → `isFinite`, `jestCałkowita` → `isInteger`, `jestNieLiczbą` → `isNaN`, `jestBezpiecznąCałkowitą` → `isSafeInteger`, `parsujUłamek` → `parseFloat`, `parsujCałkowitą` → `parseInt`, `NAJWIĘKSZA` → `MAX_VALUE`, `NAJMNIEJSZA_DODATNIA` → `MIN_VALUE`, `NIESKOŃCZONOŚĆ` → `POSITIVE_INFINITY`, `MINUS_NIESKOŃCZONOŚĆ` → `NEGATIVE_INFINITY`, `NAJWIĘKSZA_BEZPIECZNA` → `MAX_SAFE_INTEGER`, `NAJMNIEJSZA_BEZPIECZNA` → `MIN_SAFE_INTEGER`, `EPSYLON` → `EPSILON`.

### `Boolean`

`naCiąg` → `toString`, `wartość` → `valueOf`.

### `BigInt`

`naCiąg` → `toString`, `naCiągLokalny` → `toLocaleString`, `wartość` → `valueOf`.

### `Symbol`

`naCiąg` → `toString`, `naCiągLokalny` → `toLocaleString`, `wartość` → `valueOf`, `opis` → `description`.

### `ObjectConstructor`

`przypisz` → `assign`, `utwórz` → `create`, `zdefiniujWłaściwość` → `defineProperty`, `zdefiniujWłaściwości` → `defineProperties`, `pary` → `entries`, `zamroź` → `freeze`, `zPar` → `fromEntries`, `opisWłaściwości` → `getOwnPropertyDescriptor`, `opisyWłaściwości` → `getOwnPropertyDescriptors`, `nazwyWłasnych` → `getOwnPropertyNames`, `symboleWłasnych` → `getOwnPropertySymbols`, `prototyp` → `getPrototypeOf`, `ustawPrototyp` → `setPrototypeOf`, `grupuj` → `groupBy`, `maWłasną` → `hasOwn`, `takiSam` → `is`, `jestRozszerzalny` → `isExtensible`, `jestZamrożony` → `isFrozen`, `jestZapieczętowany` → `isSealed`, `klucze` → `keys`, `zablokujRozszerzanie` → `preventExtensions`, `zapieczętuj` → `seal`, `wartości` → `values`.

### `Math`

`wartośćBezwzględna` → `abs`, `arcusCosinus` → `acos`, `areaCosinusHiperboliczny` → `acosh`, `arcusSinus` → `asin`, `areaSinusHiperboliczny` → `asinh`, `arcusTangens` → `atan`, `areaTangensHiperboliczny` → `atanh`, `arcusTangens2` → `atan2`, `pierwiastekSześcienny` → `cbrt`, `sufit` → `ceil`, `zeraWiodące32` → `clz32`, `cosinus` → `cos`, `cosinusHiperboliczny` → `cosh`, `eksponenta` → `exp`, `eksponentaMinus1` → `expm1`, `podłoga` → `floor`, `zaokrąglij32` → `fround`, `zaokrąglij16` → `f16round`, `przeciwprostokątna` → `hypot`, `pomnóż32` → `imul`, `logarytm` → `log`, `logarytm1p` → `log1p`, `logarytm10` → `log10`, `logarytm2` → `log2`, `maksimum` → `max`, `minimum` → `min`, `potęga` → `pow`, `losowa` → `random`, `zaokrąglij` → `round`, `znak` → `sign`, `sinus` → `sin`, `sinusHiperboliczny` → `sinh`, `pierwiastek` → `sqrt`, `tangens` → `tan`, `tangensHiperboliczny` → `tanh`, `obetnij` → `trunc`.

Po angielsku: `E`, `LN10`, `LN2`, `LOG10E`, `LOG2E`, `PI`, `SQRT1_2`, `SQRT2` (symbole matematyczne).

### `JSON`

`parsuj` → `parse`, `naCiąg` → `stringify`.

Po angielsku: `rawJSON`, `isRawJSON` (niskopoziomowa obsługa surowego JSON).

### `Promise<T>`

`następnie` → `then`, `przechwyć` → `catch`, `naKoniec` → `finally`.

### `PromiseConstructor`

`wszystkie` → `all`, `wszystkieZakończone` → `allSettled`, `którakolwiek` → `any`, `wyścig` → `race`, `spełniona` → `resolve`, `odrzucona` → `reject`, `zRozstrzygaczami` → `withResolvers`, `spróbujWywołać` → `try`.

### `Map<K, V>`

`pobierz` → `get`, `ustaw` → `set`, `ma` → `has`, `skasuj` → `delete`, `wyczyść` → `clear`, `dlaKażdego` → `forEach`, `klucze` → `keys`, `wartości` → `values`, `pary` → `entries`, `rozmiar` → `size`.

### `MapConstructor`

`grupuj` → `groupBy`.

### `Set<T>`

`dodaj` → `add`, `ma` → `has`, `skasuj` → `delete`, `wyczyść` → `clear`, `dlaKażdego` → `forEach`, `klucze` → `keys`, `wartości` → `values`, `pary` → `entries`, `rozmiar` → `size`, `różnica` → `difference`, `przecięcie` → `intersection`, `suma` → `union`, `różnicaSymetryczna` → `symmetricDifference`, `jestPodzbiorem` → `isSubsetOf`, `jestNadzbiorem` → `isSupersetOf`, `jestRozłączny` → `isDisjointFrom`.

### `WeakMap<K, V>`

`pobierz` → `get`, `ustaw` → `set`, `ma` → `has`, `skasuj` → `delete`.

### `WeakSet<T>`

`dodaj` → `add`, `ma` → `has`, `skasuj` → `delete`.

### `Date`

`naCiąg` → `toString`, `naCiągLokalny` → `toLocaleString`, `wartość` → `valueOf`, `pobierzDzień` → `getDate`, `pobierzDzieńTygodnia` → `getDay`, `pobierzRok` → `getFullYear`, `pobierzGodzinę` → `getHours`, `pobierzMilisekundy` → `getMilliseconds`, `pobierzMinuty` → `getMinutes`, `pobierzMiesiąc` → `getMonth`, `pobierzSekundy` → `getSeconds`, `pobierzCzas` → `getTime`, `pobierzPrzesunięcieStrefy` → `getTimezoneOffset`, `pobierzDzieńUTC` → `getUTCDate`, `pobierzDzieńTygodniaUTC` → `getUTCDay`, `pobierzRokUTC` → `getUTCFullYear`, `pobierzGodzinęUTC` → `getUTCHours`, `pobierzMilisekundyUTC` → `getUTCMilliseconds`, `pobierzMinutyUTC` → `getUTCMinutes`, `pobierzMiesiącUTC` → `getUTCMonth`, `pobierzSekundyUTC` → `getUTCSeconds`, `ustawDzień` → `setDate`, `ustawRok` → `setFullYear`, `ustawGodzinę` → `setHours`, `ustawMilisekundy` → `setMilliseconds`, `ustawMinuty` → `setMinutes`, `ustawMiesiąc` → `setMonth`, `ustawSekundy` → `setSeconds`, `ustawCzas` → `setTime`, `ustawDzieńUTC` → `setUTCDate`, `ustawRokUTC` → `setUTCFullYear`, `ustawGodzinęUTC` → `setUTCHours`, `ustawMilisekundyUTC` → `setUTCMilliseconds`, `ustawMinutyUTC` → `setUTCMinutes`, `ustawMiesiącUTC` → `setUTCMonth`, `ustawSekundyUTC` → `setUTCSeconds`, `naCiągDaty` → `toDateString`, `naCiągCzasu` → `toTimeString`, `naISO` → `toISOString`, `naUTC` → `toUTCString`, `naJSON` → `toJSON`, `naDatęLokalną` → `toLocaleDateString`, `naCzasLokalny` → `toLocaleTimeString`.

Po angielsku: `toGMTString`, `getYear`, `setYear` (przestarzałe).

### `DateConstructor`

`teraz` → `now`, `parsuj` → `parse`.

Po angielsku: `UTC` (skrót nazwy czasu).

### `RegExp`

`naCiąg` → `toString`, `wykonaj` → `exec`, `testuj` → `test`, `źródło` → `source`, `flagi` → `flags`, `wszystkieDopasowania` → `global`, `bezWielkościLiter` → `ignoreCase`, `wieloliniowe` → `multiline`, `kropkaŁapieWszystko` → `dotAll`, `lepkie` → `sticky`, `unikod` → `unicode`, `zbioryUnikodu` → `unicodeSets`, `zIndeksami` → `hasIndices`.

### `RegExpConstructor`

`ucieknij` → `escape`.

Po angielsku: 14 nazw, np. `$_` (przestarzałe właściwości globalne).

### `Error`

`naCiąg` → `toString`, `nazwa` → `name`, `komunikat` → `message`, `stos` → `stack`, `przyczyna` → `cause`.

### `ErrorConstructor`

`jestBłędem` → `isError`.

### `CallableFunction`

`wywołaj` → `call`, `zastosuj` → `apply`, `powiąż` → `bind`.

### `Generator<T, TReturn, TNext>`

`dalej` → `next`, `zakończ` → `return`, `rzuć` → `throw`.

### `Console`

`wypisz` → `log`, `informuj` → `info`, `diagnozuj` → `debug`, `ostrzeż` → `warn`, `błąd` → `error`, `obejrzyj` → `dir`, `czas` → `time`, `koniecCzasu` → `timeEnd`, `wypiszCzas` → `timeLog`, `ślad` → `trace`, `zapewnij` → `assert`, `wyczyść` → `clear`, `licz` → `count`, `zresetujLicznik` → `countReset`, `grupa` → `group`, `zwiniętaGrupa` → `groupCollapsed`, `koniecGrupy` → `groupEnd`, `tabela` → `table`.

Po angielsku: `_stdoutErrorHandler`, `_stderrErrorHandler`, `_ignoreErrors`, `_times`, `_stdout`, `_stderr` (wnętrze Node.js); `createTask` (narzędzia debuggera).

### `URL`

`naCiąg` → `toString`, `naJSON` → `toJSON`, `adres` → `href`, `pochodzenie` → `origin`, `protokół` → `protocol`, `użytkownik` → `username`, `hasło` → `password`, `gospodarz` → `host`, `nazwaGospodarza` → `hostname`, `ścieżka` → `pathname`, `zapytanie` → `search`, `parametry` → `searchParams`, `fragment` → `hash`.

Po angielsku: `port` (to samo słowo po polsku).

### `URLSearchParams`

`naCiąg` → `toString`, `rozmiar` → `size`, `dopisz` → `append`, `skasuj` → `delete`, `pobierz` → `get`, `pobierzWszystkie` → `getAll`, `ma` → `has`, `ustaw` → `set`, `sortuj` → `sort`, `pary` → `entries`, `dlaKażdego` → `forEach`, `klucze` → `keys`, `wartości` → `values`.

### `AbortController`

`sygnał` → `signal`, `przerwij` → `abort`.

### `AbortSignal`

`przerwany` → `aborted`, `powód` → `reason`, `rzućJeśliPrzerwany` → `throwIfAborted`, `gdyPrzerwano` → `onabort`.

## DOM (`/dom`)

### `StyleMedia`

`typ` → `type`, `dopasujNośnik` → `matchMedium`.

### `EventTarget`

`dodajNasłuch` → `addEventListener`, `usuńNasłuch` → `removeEventListener`, `wyślijZdarzenie` → `dispatchEvent`.

### `Node`

`tekst` → `textContent`, `dodajDziecko` → `appendChild`, `usuńDziecko` → `removeChild`, `zastąpDziecko` → `replaceChild`, `wstawPrzed` → `insertBefore`, `sklonuj` → `cloneNode`, `zawiera` → `contains`, `rodzic` → `parentNode`, `elementNadrzędny` → `parentElement`, `węzłyPotomne` → `childNodes`, `pierwszyWęzeł` → `firstChild`, `ostatniWęzeł` → `lastChild`, `następnyWęzeł` → `nextSibling`, `poprzedniWęzeł` → `previousSibling`, `nazwaWęzła` → `nodeName`, `typWęzła` → `nodeType`, `wartośćWęzła` → `nodeValue`, `maDzieci` → `hasChildNodes`, `dokumentWłaściciela` → `ownerDocument`, `jestPołączony` → `isConnected`, `znormalizuj` → `normalize`, `jestRówny` → `isEqualNode`, `jestTymSamym` → `isSameNode`.

### `Element`

`znajdź` → `querySelector`, `znajdźWszystkie` → `querySelectorAll`, `dołącz` → `append`, `dołączNaPoczątek` → `prepend`, `zastąpDzieci` → `replaceChildren`, `dzieci` → `children`, `liczbaDzieci` → `childElementCount`, `pierwszeDziecko` → `firstElementChild`, `ostatnieDziecko` → `lastElementChild`, `pobierzAtrybut` → `getAttribute`, `ustawAtrybut` → `setAttribute`, `usuńAtrybut` → `removeAttribute`, `maAtrybut` → `hasAttribute`, `przełączAtrybut` → `toggleAttribute`, `atrybuty` → `attributes`, `klasy` → `classList`, `nazwaKlasy` → `className`, `wnętrzeHTML` → `innerHTML`, `całyHTML` → `outerHTML`, `usuń` → `remove`, `najbliższy` → `closest`, `pasuje` → `matches`, `przewińDoWidoku` → `scrollIntoView`, `prostokąt` → `getBoundingClientRect`, `nazwaZnacznika` → `tagName`, `wstawHTML` → `insertAdjacentHTML`, `wstawElement` → `insertAdjacentElement`, `wstawPrzedSobą` → `before`, `wstawPoSobie` → `after`, `zastąp` → `replaceWith`, `następnyElement` → `nextElementSibling`, `poprzedniElement` → `previousElementSibling`, `znajdźPoKlasie` → `getElementsByClassName`, `znajdźPoZnaczniku` → `getElementsByTagName`, `szerokośćKlienta` → `clientWidth`, `wysokośćKlienta` → `clientHeight`, `szerokośćPrzewijania` → `scrollWidth`, `wysokośćPrzewijania` → `scrollHeight`, `przewinięcieZGóry` → `scrollTop`, `przewinięcieZLewej` → `scrollLeft`, `przewiń` → `scroll`, `przewińDo` → `scrollTo`, `przewińO` → `scrollBy`.

### `HTMLElement`

`styl` → `style`, `dane` → `dataset`, `ukryty` → `hidden`, `ustawFokus` → `focus`, `usuńFokus` → `blur`, `kliknij` → `click`, `tekstWidoczny` → `innerText`, `tytuł` → `title`, `szerokość` → `offsetWidth`, `wysokość` → `offsetHeight`.

### `HTMLInputElement`

`wartość` → `value`, `wyłączony` → `disabled`, `wymagany` → `required`, `zaznaczony` → `checked`, `podpowiedź` → `placeholder`, `tylkoOdczyt` → `readOnly`, `zaznaczTekst` → `select`, `pliki` → `files`.

### `HTMLTextAreaElement`

`wartość` → `value`, `wyłączony` → `disabled`, `wymagany` → `required`, `podpowiedź` → `placeholder`, `tylkoOdczyt` → `readOnly`, `zaznaczTekst` → `select`.

### `HTMLSelectElement`

`wartość` → `value`, `wyłączony` → `disabled`, `wymagany` → `required`, `wybranyIndeks` → `selectedIndex`, `opcje` → `options`.

### `HTMLButtonElement`

`wartość` → `value`, `wyłączony` → `disabled`.

### `HTMLFormElement`

`wyślij` → `submit`, `zresetuj` → `reset`, `pola` → `elements`, `sprawdźPoprawność` → `checkValidity`, `poprośOWysłanie` → `requestSubmit`.

### `HTMLAnchorElement`

`adres` → `href`.

### `HTMLImageElement`

`źródło` → `src`, `opis` → `alt`.

### `DOMTokenList`

`dodaj` → `add`, `usuń` → `remove`, `przełącz` → `toggle`, `zawiera` → `contains`, `zastąp` → `replace`, `długość` → `length`.

### `Document`

`znajdź` → `querySelector`, `znajdźWszystkie` → `querySelectorAll`, `dołącz` → `append`, `dołączNaPoczątek` → `prepend`, `zastąpDzieci` → `replaceChildren`, `dzieci` → `children`, `liczbaDzieci` → `childElementCount`, `pierwszeDziecko` → `firstElementChild`, `ostatnieDziecko` → `lastElementChild`, `utwórzElement` → `createElement`, `utwórzElementNS` → `createElementNS`, `utwórzWęzełTekstowy` → `createTextNode`, `utwórzFragment` → `createDocumentFragment`, `znajdźPoId` → `getElementById`, `znajdźPoKlasie` → `getElementsByClassName`, `znajdźPoZnaczniku` → `getElementsByTagName`, `treść` → `body`, `nagłówekDokumentu` → `head`, `tytuł` → `title`, `korzeń` → `documentElement`, `aktywnyElement` → `activeElement`, `adresUrl` → `URL`, `ciasteczka` → `cookie`.

### `DocumentFragment`

`znajdź` → `querySelector`, `znajdźWszystkie` → `querySelectorAll`, `dołącz` → `append`, `dołączNaPoczątek` → `prepend`, `zastąpDzieci` → `replaceChildren`, `dzieci` → `children`, `liczbaDzieci` → `childElementCount`, `pierwszeDziecko` → `firstElementChild`, `ostatnieDziecko` → `lastElementChild`.

### `Event`

`zapobiegnijDomyślnemu` → `preventDefault`, `zatrzymajPropagację` → `stopPropagation`, `zatrzymajNatychmiast` → `stopImmediatePropagation`, `cel` → `target`, `bieżącyCel` → `currentTarget`, `rodzajZdarzenia` → `type`, `domyślneZapobiegnięte` → `defaultPrevented`.

### `KeyboardEvent`

`klawisz` → `key`, `kodKlawisza` → `code`, `zCtrl` → `ctrlKey`, `zShift` → `shiftKey`, `zAlt` → `altKey`, `zMeta` → `metaKey`, `powtórzony` → `repeat`.

### `MouseEvent`

`pozycjaX` → `clientX`, `pozycjaY` → `clientY`, `przycisk` → `button`.

### `Storage`

`pobierz` → `getItem`, `ustaw` → `setItem`, `skasuj` → `removeItem`, `wyczyść` → `clear`, `klucz` → `key`, `rozmiar` → `length`.

### `Window`

`powiadom` → `alert`, `potwierdź` → `confirm`, `zapytaj` → `prompt`, `następnaKlatka` → `requestAnimationFrame`, `anulujKlatkę` → `cancelAnimationFrame`, `lokalizacja` → `location`, `historia` → `history`, `nawigator` → `navigator`, `przewińDo` → `scrollTo`, `przewińO` → `scrollBy`, `obliczStyl` → `getComputedStyle`, `szerokośćOkna` → `innerWidth`, `wysokośćOkna` → `innerHeight`, `otwórz` → `open`, `zamknij` → `close`, `pamięćLokalna` → `localStorage`, `pamięćSesji` → `sessionStorage`.

Nazwy zdarzeń: `kliknięcie` → `click`, `podwójneKliknięcie` → `dblclick`, `menuKontekstowe` → `contextmenu`, `kliknięciePomocnicze` → `auxclick`, `wciśnięcieKlawisza` → `keydown`, `zwolnienieKlawisza` → `keyup`, `naciśnięcieKlawisza` → `keypress`, `wpisywanie` → `input`, `przedWpisaniem` → `beforeinput`, `zmiana` → `change`, `niepoprawność` → `invalid`, `wysłanie` → `submit`, `zresetowanie` → `reset`, `daneFormularza` → `formdata`, `fokus` → `focus`, `utrataFokusu` → `blur`, `wejścieFokusu` → `focusin`, `wyjścieFokusu` → `focusout`, `załadowanie` → `load`, `wyładowanie` → `unload`, `przedWyładowaniem` → `beforeunload`, `przewinięcie` → `scroll`, `koniecPrzewijania` → `scrollend`, `zmianaRozmiaru` → `resize`, `obrótKółka` → `wheel`, `najechanie` → `mouseover`, `zjechanie` → `mouseout`, `wejścieKursora` → `mouseenter`, `wyjścieKursora` → `mouseleave`, `ruchMyszy` → `mousemove`, `wciśnięcieMyszy` → `mousedown`, `puszczenieMyszy` → `mouseup`, `przeciąganie` → `drag`, `upuszczenie` → `drop`, `początekPrzeciągania` → `dragstart`, `koniecPrzeciągania` → `dragend`, `wejściePrzeciągania` → `dragenter`, `wyjściePrzeciągania` → `dragleave`, `przeciąganieNad` → `dragover`, `wciśnięcieWskaźnika` → `pointerdown`, `puszczenieWskaźnika` → `pointerup`, `ruchWskaźnika` → `pointermove`, `wejścieWskaźnika` → `pointerenter`, `wyjścieWskaźnika` → `pointerleave`, `najechanieWskaźnikiem` → `pointerover`, `zjechanieWskaźnikiem` → `pointerout`, `anulowanieWskaźnika` → `pointercancel`, `surowaZmianaWskaźnika` → `pointerrawupdate`, `przechwycenieWskaźnika` → `gotpointercapture`, `utrataPrzechwyceniaWskaźnika` → `lostpointercapture`, `zmianaBlokadyKursora` → `pointerlockchange`, `błądBlokadyKursora` → `pointerlockerror`, `dotknięcie` → `touchstart`, `koniecDotyku` → `touchend`, `ruchDotyku` → `touchmove`, `anulowanieDotyku` → `touchcancel`, `początekAnimacji` → `animationstart`, `koniecAnimacji` → `animationend`, `powtórzenieAnimacji` → `animationiteration`, `anulowanieAnimacji` → `animationcancel`, `początekPrzejścia` → `transitionstart`, `koniecPrzejścia` → `transitionend`, `uruchomieniePrzejścia` → `transitionrun`, `anulowaniePrzejścia` → `transitioncancel`, `początekAnimacjiWebkit` → `webkitanimationstart`, `koniecAnimacjiWebkit` → `webkitanimationend`, `powtórzenieAnimacjiWebkit` → `webkitanimationiteration`, `koniecPrzejściaWebkit` → `webkittransitionend`, `początekKompozycji` → `compositionstart`, `zmianaKompozycji` → `compositionupdate`, `koniecKompozycji` → `compositionend`, `kopiowanie` → `copy`, `wycinanie` → `cut`, `wklejanie` → `paste`, `zaznaczenie` → `select`, `początekZaznaczania` → `selectstart`, `zmianaZaznaczenia` → `selectionchange`, `gotowyDokument` → `DOMContentLoaded`, `zmianaStanuGotowości` → `readystatechange`, `zmianaWidoczności` → `visibilitychange`, `zmianaPełnegoEkranu` → `fullscreenchange`, `błądPełnegoEkranu` → `fullscreenerror`, `przełączenie` → `toggle`, `przedPrzełączeniem` → `beforetoggle`, `przedDopasowaniem` → `beforematch`, `zmianaSlotu` → `slotchange`, `naruszeniePolitykiBezpieczeństwa` → `securitypolicyviolation`, `utrataKontekstu` → `contextlost`, `przywrócenieKontekstu` → `contextrestored`, `anulowanie` → `cancel`, `odtworzenie` → `play`, `odtwarzanie` → `playing`, `pauza` → `pause`, `oczekiwanie` → `waiting`, `możnaOdtwarzać` → `canplay`, `możnaOdtworzyćDoKońca` → `canplaythrough`, `zmianaCzasuTrwania` → `durationchange`, `opróżnienieMediów` → `emptied`, `koniecOdtwarzania` → `ended`, `załadowaneDane` → `loadeddata`, `załadowaneMetadane` → `loadedmetadata`, `początekŁadowania` → `loadstart`, `koniecŁadowania` → `loadend`, `postęp` → `progress`, `zmianaSzybkości` → `ratechange`, `przeszukano` → `seeked`, `przeszukiwanie` → `seeking`, `utknięcie` → `stalled`, `zawieszenie` → `suspend`, `zmianaCzasu` → `timeupdate`, `zmianaGłośności` → `volumechange`, `zaszyfrowane` → `encrypted`, `oczekiwanieNaKlucz` → `waitingforkey`, `wejścieWObrazWObrazie` → `enterpictureinpicture`, `wyjścieZObrazuWObrazie` → `leavepictureinpicture`, `zmianaNapisu` → `cuechange`, `wejście` → `enter`, `wyjście` → `exit`, `przerwanie` → `abort`, `błąd` → `error`, `limitCzasu` → `timeout`, `sukces` → `success`, `ukończenie` → `complete`, `zablokowanie` → `blocked`, `potrzebnaAktualizacja` → `upgradeneeded`, `zmianaWersji` → `versionchange`, `otwarcie` → `open`, `zamknięcie` → `close`, `zamykanie` → `closing`, `wiadomość` → `message`, `błądWiadomości` → `messageerror`, `połączenie` → `connect`, `łączenie` → `connecting`, `rozłączenie` → `disconnect`, `start` → `start`, `stop` → `stop`, `koniec` → `end`, `zakończenie` → `finish`, `wznowienie` → `resume`, `usunięcie` → `remove`, `zwolnienie` → `release`, `zdjęcie` → `dispose`, `aktualizacja` → `update`, `początekAktualizacji` → `updatestart`, `koniecAktualizacji` → `updateend`, `znalezionoAktualizację` → `updatefound`, `dostępneDane` → `dataavailable`, `kanałDanych` → `datachannel`, `niskiBufor` → `bufferedamountlow`, `ścieżka` → `track`, `dodanieŚcieżki` → `addtrack`, `usunięcieŚcieżki` → `removetrack`, `wyciszenie` → `mute`, `włączenieDźwięku` → `unmute`, `dodanieBuforaŹródła` → `addsourcebuffer`, `usunięcieBuforaŹródła` → `removesourcebuffer`, `zamknięcieŹródła` → `sourceclose`, `koniecŹródła` → `sourceended`, `otwarcieŹródła` → `sourceopen`, `ładowanie` → `loading`, `koniecWczytywaniaCzcionek` → `loadingdone`, `błądWczytywaniaCzcionek` → `loadingerror`, `granicaSłowa` → `boundary`, `znacznik` → `mark`, `zmianaGłosów` → `voiceschanged`, `przetwarzanieDźwięku` → `audioprocess`, `błądProcesora` → `processorerror`, `zmianaStanu` → `statechange`, `zdjęcieZKolejki` → `dequeue`, `zmianaStatusówKluczy` → `keystatuseschange`, `komunikatMIDI` → `midimessage`, `zmianaTonu` → `tonechange`, `kandydatICE` → `icecandidate`, `błądKandydataICE` → `icecandidateerror`, `zmianaStanuPołączeniaICE` → `iceconnectionstatechange`, `zmianaStanuZbieraniaICE` → `icegatheringstatechange`, `zmianaStanuPołączenia` → `connectionstatechange`, `zmianaStanuSygnalizacji` → `signalingstatechange`, `potrzebneNegocjacje` → `negotiationneeded`, `zmianaStanuZbierania` → `gatheringstatechange`, `zmianaWybranejParyKandydatów` → `selectedcandidatepairchange`, `zmianaDanychPłatnika` → `payerdetailchange`, `zmianaMetodyPłatności` → `paymentmethodchange`, `zmianaAdresuDostawy` → `shippingaddresschange`, `zmianaOpcjiDostawy` → `shippingoptionchange`, `pokazanie` → `show`, `zmianaKontrolera` → `controllerchange`, `zmianaUrządzeń` → `devicechange`, `ruchUrządzenia` → `devicemotion`, `orientacjaUrządzenia` → `deviceorientation`, `bezwzględnaOrientacjaUrządzenia` → `deviceorientationabsolute`, `zmianaOrientacji` → `orientationchange`, `podłączenieKontrolera` → `gamepadconnected`, `odłączenieKontrolera` → `gamepaddisconnected`, `zmianaHasha` → `hashchange`, `zmianaHistorii` → `popstate`, `zmianaMagazynu` → `storage`, `zmianaJęzyka` → `languagechange`, `połączenieSieciowe` → `online`, `brakSieci` → `offline`, `ukrycieStrony` → `pagehide`, `pokazanieStrony` → `pageshow`, `odsłonięcieStrony` → `pagereveal`, `zamianaStrony` → `pageswap`, `przedDrukowaniem` → `beforeprint`, `poDrukowaniu` → `afterprint`, `nieobsłużoneOdrzucenie` → `unhandledrejection`, `obsłużoneOdrzucenie` → `rejectionhandled`, `przepełnienieBuforaZasobów` → `resourcetimingbufferfull`.

## Node.js (`/node`)

### `EventEmitter<T>`

`na` → `on`, `raz` → `once`, `wyłącz` → `off`, `emituj` → `emit`, `dodajNasłuch` → `addListener`, `usuńNasłuch` → `removeListener`, `dodajNaPoczątek` → `prependListener`, `razNaPoczątek` → `prependOnceListener`, `usuńWszystkieNasłuchy` → `removeAllListeners`, `ustawLimitNasłuchów` → `setMaxListeners`, `limitNasłuchów` → `getMaxListeners`, `nasłuchy` → `listeners`, `surowe` → `rawListeners`, `liczbaNasłuchów` → `listenerCount`, `nazwyZdarzeń` → `eventNames`.

Po angielsku: `_events`, `_eventsCount`, `_maxListeners` (wnętrze Node.js).

### `Buffer`

`naCiąg` → `toString`, `naCiągLokalny` → `toLocaleString`, `naJSON` → `toJSON`, `równy` → `equals`, `porównaj` → `compare`, `kopiuj` → `copy`, `wytnij` → `slice`, `podwidok` → `subarray`, `wypełnij` → `fill`, `zapisz` → `write`, `zawiera` → `includes`, `indeks` → `indexOf`, `ostatniIndeks` → `lastIndexOf`, `zamieńBajty16` → `swap16`, `zamieńBajty32` → `swap32`, `zamieńBajty64` → `swap64`.

Po angielsku: 15 nazw, np. `asciiSlice` (wnętrze Node.js).

### `BufferConstructor`

`z` → `from`, `zElementów` → `of`, `zaalokuj` → `alloc`, `zaalokujBezZerowania` → `allocUnsafe`, `zaalokujPozaPulą` → `allocUnsafeSlow`, `złącz` → `concat`, `porównaj` → `compare`, `długośćBajtów` → `byteLength`, `jestBuforem` → `isBuffer`, `obsługujeKodowanie` → `isEncoding`, `skopiujBajtyZ` → `copyBytesFrom`, `rozmiarPuli` → `poolSize`.

### `NodeJS.Timeout`

`zamknij` → `close`, `maReferencję` → `hasRef`, `podtrzymajProces` → `ref`, `niePodtrzymujProcesu` → `unref`, `odśwież` → `refresh`.

### `NodeJS.Immediate`

`maReferencję` → `hasRef`, `podtrzymajProces` → `ref`, `niePodtrzymujProcesu` → `unref`.

### `tty.ReadStream`

`czySurowy` → `isRaw`, `ustawTrybSurowy` → `setRawMode`.

### `tty.WriteStream`

`wyczyśćWiersz` → `clearLine`, `wyczyśćEkranWDół` → `clearScreenDown`, `przenieśKursorDo` → `cursorTo`, `przesuńKursor` → `moveCursor`, `pobierzGłębięKolorów` → `getColorDepth`, `maKolory` → `hasColors`, `pobierzRozmiarOkna` → `getWindowSize`, `kolumny` → `columns`, `liczbaWierszy` → `rows`.

### `net.Socket`

`zapisz` → `write`, `zakończ` → `end`, `podłącz` → `connect`, `zniszczWkrótce` → `destroySoon`, `zresetujIZniszcz` → `resetAndDestroy`, `ustawBezOpóźnienia` → `setNoDelay`, `ustawPodtrzymywanie` → `setKeepAlive`, `pobierzTypUsługi` → `getTypeOfService`, `ustawTypUsługi` → `setTypeOfService`, `adresKontaktowy` → `address`, `ustawLimitCzasu` → `setTimeout`, `adresyPróbowanePrzyWyborzeRodziny` → `autoSelectFamilyAttemptedAddresses`, `rozmiarBufora` → `bufferSize`, `odczytaneBajty` → `bytesRead`, `zapisaneBajty` → `bytesWritten`, `łączenie` → `connecting`, `oczekujący` → `pending`, `zniszczony` → `destroyed`, `adresLokalny` → `localAddress`, `portLokalny` → `localPort`, `rodzinaLokalna` → `localFamily`, `stanGotowości` → `readyState`, `adresZdalny` → `remoteAddress`, `rodzinaZdalna` → `remoteFamily`, `portZdalny` → `remotePort`, `limitCzasu` → `timeout`.

### `net.Server`

`nasłuchuj` → `listen`, `zamknij` → `close`, `adresKontaktowy` → `address`, `pobierzLiczbęPołączeń` → `getConnections`, `podtrzymajProces` → `ref`, `niePodtrzymujProcesu` → `unref`, `maksLiczbaPołączeń` → `maxConnections`, `liczbaPołączeń` → `connections`, `czyNasłuchuje` → `listening`.

### `URLPattern`

`wykonaj` → `exec`, `testuj` → `test`, `protokół` → `protocol`, `użytkownik` → `username`, `hasło` → `password`, `nazwaGospodarza` → `hostname`, `ścieżka` → `pathname`, `zapytanie` → `search`, `fragment` → `hash`, `zawieraGrupyWyrażeń` → `hasRegExpGroups`.

Po angielsku: `port` (to samo słowo po polsku).

### `NodeJS.ReadableStream`

`czytelny` → `readable`, `odczytaj` → `read`, `ustawKodowanie` → `setEncoding`, `wstrzymaj` → `pause`, `wznów` → `resume`, `czyWstrzymany` → `isPaused`, `przekieruj` → `pipe`, `zatrzymajPrzekierowanie` → `unpipe`, `cofnij` → `unshift`, `opakujStrumień` → `wrap`.

### `NodeJS.WritableStream`

`zapisywalny` → `writable`, `zapisz` → `write`, `zakończ` → `end`.

### `NodeJS.Socket`

`czyTerminal` → `isTTY`.

Nazwy zdarzeń: `błąd` → `error`, `dane` → `data`, `koniec` → `end`, `zamknięcie` → `close`, `zakończenie` → `finish`, `otwarcie` → `open`, `połączenie` → `connection`, `żądanie` → `request`, `odpowiedź` → `response`, `nasłuchiwanie` → `listening`, `opróżnienie` → `drain`, `czytelne` → `readable`, `wyjście` → `exit`, `limitCzasu` → `timeout`, `wiadomość` → `message`.
