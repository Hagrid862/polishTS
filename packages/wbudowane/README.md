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

Ograniczenia: aliasy nie istnieją w innym „realm” (`vm`, `iframe`); `length` funkcji i tablice typowane (`Uint8Array` itd.) nie dostają polskich nazw; metoda dostępna dopiero w nowszym silniku (np. `Set.union`) ma alias, który tam, gdzie jej brak, zwraca `undefined`.

## Eksporty

`Tablica`, `Ciąg`, `Liczba`, `Logiczna`, `DużaLiczba`, `Symbole`, `Obiekt`, `Matematyka`, `Json`, `Obietnica`, `Mapa`, `Zbiór`, `SłabaMapa`, `SłabyZbiór`, `Data`, `Wyrażenie`, `Błąd`, `BłądTypu`, `BłądZakresu`, `BłądSkładni`, `BłądOdwołania`, `BłądURI`, `BłądZbiorczy`, `Funkcja`, `AdresURL`, `ParametryURL`, `Przerywacz`, `konsola`, `ustawLimitCzasu`, `wyczyśćLimitCzasu`, `ustawInterwał`, `wyczyśćInterwał`, `dodajMikrozadanie`, `sklonuj`, `pobierz` (`fetch`), `zakodujURI`, `odkodujURI`, `zakodujSkładnikURI`, `odkodujSkładnikURI`, `naBase64`, `zBase64`; z `/node`: `Emiter`, `Bufor`; z `/dom`: `dokument`, `okno`.

## Co zostaje po angielsku

- Nazwy globalne bez eksportu: `Intl`, `Reflect`, `Proxy`, `Atomics`, `Temporal`, `globalThis`, `NaN`, `Infinity`, strumienie i pozostałe API sieciowe (`Request`, `Response`, `Headers`, `FormData`, `Blob`).
- Właściwości obiektów z opcjami i wynikami (np. `{ cause }`, `opcje` konstruktora `Date`, pola `Response`): to dane, nie metody, więc alias na prototypie nie ma ich gdzie dopiąć.
- Elementy DOM i zdarzenia spoza list poniżej.
- Członkowie wymienieni pod poszczególnymi interfejsami.

## JavaScript

### `Array<T>`

`naCiąg` → `toString`, `naCiągLokalny` → `toLocaleString`, `długość` → `length`, `naPozycji` → `at`, `złącz` → `concat`, `kopiujWewnątrz` → `copyWithin`, `wypełnij` → `fill`, `znajdź` → `find`, `znajdźIndeks` → `findIndex`, `znajdźOstatni` → `findLast`, `znajdźOstatniIndeks` → `findLastIndex`, `ostatniIndeks` → `lastIndexOf`, `indeks` → `indexOf`, `zdejmij` → `pop`, `dodaj` → `push`, `odwróć` → `reverse`, `zdejmijPierwszy` → `shift`, `dodajNaPoczątek` → `unshift`, `wytnij` → `slice`, `sortuj` → `sort`, `zmodyfikuj` → `splice`, `zawiera` → `includes`, `połącz` → `join`, `klucze` → `keys`, `pary` → `entries`, `wartości` → `values`, `dlaKażdego` → `forEach`, `filtruj` → `filter`, `spłaszcz` → `flat`, `mapujISpłaszcz` → `flatMap`, `mapuj` → `map`, `każdy` → `every`, `któryś` → `some`, `zredukuj` → `reduce`, `zredukujOdPrawej` → `reduceRight`, `odwrócona` → `toReversed`, `posortowana` → `toSorted`, `zmodyfikowana` → `toSpliced`, `zZamienionym` → `with`.

### `ArrayConstructor`

`jestTablicą` → `isArray`, `z` → `from`, `zAsynchroniczne` → `fromAsync`, `zElementów` → `of`.

### `String`

`naCiąg` → `toString`, `naCiągLokalny` → `toLocaleString`, `wartość` → `valueOf`, `długość` → `length`, `naPozycji` → `at`, `znak` → `charAt`, `kodZnaku` → `charCodeAt`, `punktKodowy` → `codePointAt`, `złącz` → `concat`, `kończySięNa` → `endsWith`, `zaczynaSięOd` → `startsWith`, `zawiera` → `includes`, `indeks` → `indexOf`, `ostatniIndeks` → `lastIndexOf`, `jestPoprawny` → `isWellFormed`, `naPoprawny` → `toWellFormed`, `porównaj` → `localeCompare`, `dopasuj` → `match`, `dopasujWszystkie` → `matchAll`, `znormalizuj` → `normalize`, `dopełnijKoniec` → `padEnd`, `dopełnijPoczątek` → `padStart`, `powtórz` → `repeat`, `zastąp` → `replace`, `zastąpWszystkie` → `replaceAll`, `szukaj` → `search`, `wytnij` → `slice`, `podziel` → `split`, `podciąg` → `substring`, `przytnij` → `trim`, `przytnijPoczątek` → `trimStart`, `przytnijKoniec` → `trimEnd`, `naMałeLokalnie` → `toLocaleLowerCase`, `naWielkieLokalnie` → `toLocaleUpperCase`, `naMałe` → `toLowerCase`, `naWielkie` → `toUpperCase`.

Po angielsku: 13 nazw, np. `anchor` (przestarzałe metody HTML); `substr`, `trimLeft`, `trimRight` (przestarzałe).

### `StringConstructor`

`zKodówZnaków` → `fromCharCode`, `zPunktówKodowych` → `fromCodePoint`, `surowy` → `raw`.

### `Number`

`naCiąg` → `toString`, `naCiągLokalny` → `toLocaleString`, `wartość` → `valueOf`, `wykładniczo` → `toExponential`, `zMiejscami` → `toFixed`, `zPrecyzją` → `toPrecision`.

### `NumberConstructor`

`jestSkończona` → `isFinite`, `jestCałkowita` → `isInteger`, `jestNieLiczbą` → `isNaN`, `jestBezpiecznąCałkowitą` → `isSafeInteger`, `parsujUłamek` → `parseFloat`, `parsujCałkowitą` → `parseInt`, `NAJWIĘKSZA` → `MAX_VALUE`, `NAJMNIEJSZA_DODATNIA` → `MIN_VALUE`, `NIESKOŃCZONOŚĆ` → `POSITIVE_INFINITY`, `MINUS_NIESKOŃCZONOŚĆ` → `NEGATIVE_INFINITY`, `NAJWIĘKSZA_BEZPIECZNA` → `MAX_SAFE_INTEGER`, `NAJMNIEJSZA_BEZPIECZNA` → `MIN_SAFE_INTEGER`, `EPSYLON` → `EPSILON`.

Po angielsku: `NaN` (nazwa wartości).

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

Po angielsku: `compile` (przestarzałe).

### `RegExpConstructor`

`ucieknij` → `escape`.

Po angielsku: 19 nazw, np. `input` (przestarzałe właściwości globalne).

### `Error`

`naCiąg` → `toString`, `nazwa` → `name`, `komunikat` → `message`, `stos` → `stack`, `przyczyna` → `cause`.

### `ErrorConstructor`

`jestBłędem` → `isError`.

Po angielsku: `captureStackTrace`, `stackTraceLimit`, `prepareStackTrace` (rozszerzenia silnika V8).

### `CallableFunction`

`wywołaj` → `call`, `zastosuj` → `apply`, `powiąż` → `bind`.

Po angielsku: `toString` (zwraca kod źródłowy; rzadko wołane wprost).

### `Generator<T, TReturn, TNext>`

`dalej` → `next`, `zakończ` → `return`, `rzuć` → `throw`.

### `Console`

`wypisz` → `log`, `informuj` → `info`, `diagnozuj` → `debug`, `ostrzeż` → `warn`, `błąd` → `error`, `obejrzyj` → `dir`, `czas` → `time`, `koniecCzasu` → `timeEnd`, `wypiszCzas` → `timeLog`, `ślad` → `trace`, `zapewnij` → `assert`, `wyczyść` → `clear`, `licz` → `count`, `zresetujLicznik` → `countReset`, `grupa` → `group`, `zwiniętaGrupa` → `groupCollapsed`, `koniecGrupy` → `groupEnd`, `tabela` → `table`.

Po angielsku: `_stdoutErrorHandler`, `_stderrErrorHandler`, `_ignoreErrors`, `_times`, `_stdout`, `_stderr` (wnętrze Node.js); `Console`, `dirxml`, `profile`, `profileEnd`, `timeStamp`, `context`, `createTask` (narzędzia debuggera).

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

Nazwy zdarzeń: `kliknięcie` → `click`, `podwójneKliknięcie` → `dblclick`, `menuKontekstowe` → `contextmenu`, `wciśnięcieKlawisza` → `keydown`, `zwolnienieKlawisza` → `keyup`, `wpisywanie` → `input`, `zmiana` → `change`, `wysłanie` → `submit`, `zresetowanie` → `reset`, `fokus` → `focus`, `utrataFokusu` → `blur`, `załadowanie` → `load`, `przewinięcie` → `scroll`, `zmianaRozmiaru` → `resize`, `najechanie` → `mouseover`, `zjechanie` → `mouseout`, `wejścieKursora` → `mouseenter`, `wyjścieKursora` → `mouseleave`, `ruchMyszy` → `mousemove`, `wciśnięcieMyszy` → `mousedown`, `puszczenieMyszy` → `mouseup`, `przeciąganie` → `drag`, `upuszczenie` → `drop`, `wciśnięcieWskaźnika` → `pointerdown`, `puszczenieWskaźnika` → `pointerup`, `ruchWskaźnika` → `pointermove`, `dotknięcie` → `touchstart`, `koniecDotyku` → `touchend`, `koniecAnimacji` → `animationend`, `koniecPrzejścia` → `transitionend`, `gotowyDokument` → `DOMContentLoaded`.

## Node.js (`/node`)

### `EventEmitter<T>`

`na` → `on`, `raz` → `once`, `wyłącz` → `off`, `emituj` → `emit`, `dodajNasłuch` → `addListener`, `usuńNasłuch` → `removeListener`, `dodajNaPoczątek` → `prependListener`, `razNaPoczątek` → `prependOnceListener`, `usuńWszystkieNasłuchy` → `removeAllListeners`, `ustawLimitNasłuchów` → `setMaxListeners`, `limitNasłuchów` → `getMaxListeners`, `nasłuchy` → `listeners`, `surowe` → `rawListeners`, `liczbaNasłuchów` → `listenerCount`, `nazwyZdarzeń` → `eventNames`.

Po angielsku: `_events`, `_eventsCount`, `_maxListeners` (wnętrze Node.js).

### `Buffer`

`naCiąg` → `toString`, `naCiągLokalny` → `toLocaleString`, `naJSON` → `toJSON`, `równy` → `equals`, `porównaj` → `compare`, `kopiuj` → `copy`, `wytnij` → `slice`, `podwidok` → `subarray`, `wypełnij` → `fill`, `zapisz` → `write`, `zawiera` → `includes`, `indeks` → `indexOf`, `ostatniIndeks` → `lastIndexOf`, `zamieńBajty16` → `swap16`, `zamieńBajty32` → `swap32`, `zamieńBajty64` → `swap64`.

Po angielsku: 31 nazw, np. `readBigUInt64LE` (nazwy formatów binarnych); 31 nazw, np. `writeBigUInt64LE` (nazwy formatów binarnych); 17 nazw, np. `asciiSlice` (wnętrze Node.js).

### `BufferConstructor`

`z` → `from`, `zElementów` → `of`, `zaalokuj` → `alloc`, `zaalokujBezZerowania` → `allocUnsafe`, `zaalokujPozaPulą` → `allocUnsafeSlow`, `złącz` → `concat`, `porównaj` → `compare`, `długośćBajtów` → `byteLength`, `jestBuforem` → `isBuffer`, `obsługujeKodowanie` → `isEncoding`, `skopiujBajtyZ` → `copyBytesFrom`, `rozmiarPuli` → `poolSize`.

Nazwy zdarzeń: `błąd` → `error`, `dane` → `data`, `koniec` → `end`, `zamknięcie` → `close`, `zakończenie` → `finish`, `otwarcie` → `open`, `połączenie` → `connection`, `żądanie` → `request`, `odpowiedź` → `response`, `nasłuchiwanie` → `listening`, `opróżnienie` → `drain`, `czytelne` → `readable`, `wyjście` → `exit`, `limitCzasu` → `timeout`, `wiadomość` → `message`.
