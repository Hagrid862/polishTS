/** Polish texts for the runtime errors V8 and Node.js raise most often. */

const TYPY: Record<string, string> = {
  Error: 'Błąd', TypeError: 'BłądTypu', ReferenceError: 'BłądOdwołania', RangeError: 'BłądZakresu',
  SyntaxError: 'BłądSkładni', URIError: 'BłądURI', EvalError: 'BłądEval', AggregateError: 'BłądZbiorczy', TranspileError: 'BłądTłumaczenia',
};

const czym = (co: string): string => (co === 'undefined' ? 'nieokreślonej wartości (undefined)' : co === 'null' ? 'pustki (null)' : co);

// `$1` is the first captured fragment; order matters where patterns overlap.
const WZORCE: Array<[RegExp, string | ((...części: string[]) => string)]> = [
  [/^Unknown option '(.*?)'(?:\. To specify a positional argument[\s\S]*)?$/, "Nieznana opcja '$1'"],
  [/^Option '(.*?)' argument missing$/, "Opcja '$1' wymaga wartości"],
  [/^Option '(.*?)' does not take an argument$/, "Opcja '$1' nie przyjmuje wartości"],
  [/^Option '(.*?)' argument is ambiguous[\s\S]*$/, "Niejednoznaczna wartość opcji '$1'; wartość zaczynającą się od '-' podaj po znaku '='"],
  [/^Unexpected argument '(.*?)'\. This command does not take positional arguments$/, "Nieoczekiwany argument '$1'"],
  [/^Cannot read properties of (undefined|null) \(reading '(.*)'\)$/, (co, pole) => `Nie można odczytać właściwości '${pole}' ${czym(co!)}`],
  [/^Cannot set properties of (undefined|null) \(setting '(.*)'\)$/, (co, pole) => `Nie można ustawić właściwości '${pole}' ${czym(co!)}`],
  [/^(.+) is not a function$/, '$1 nie jest funkcją'],
  [/^(.+) is not a constructor$/, '$1 nie jest konstruktorem'],
  [/^(.+) is not defined$/, '$1 nie jest zdefiniowane'],
  [/^(.+) is not iterable(?: \(.*\))?$/, '$1 nie da się przejść w pętli (nie jest iterowalne)'],
  [/^(.+) is not async iterable$/, '$1 nie jest asynchronicznie iterowalne'],
  [/^Assignment to constant variable\.$/, 'Przypisanie do stałej'],
  [/^Cannot access '(.*)' before initialization$/, "Nie można użyć '$1' przed inicjalizacją"],
  [/^Maximum call stack size exceeded$/, 'Przekroczono rozmiar stosu wywołań (rekurencja bez końca?)'],
  [/^Invalid array length$/, 'Niepoprawna długość tablicy'],
  [/^Invalid string length$/, 'Napis jest za długi'],
  [/^Invalid time value$/, 'Niepoprawna wartość daty'],
  [/^Reduce of empty array with no initial value$/, 'zredukuj na pustej tablicy bez wartości początkowej'],
  [/^Converting circular structure to JSON[\s\S]*$/, 'Nie można zapisać do JSON struktury, która odwołuje się do samej siebie'],
  [/^Do not know how to serialize a BigInt$/, 'JSON nie obsługuje typu duża_liczba (BigInt)'],
  [/^Unexpected end of JSON input$/, 'Nieoczekiwany koniec danych JSON'],
  [/^Unexpected token '?(.)'?, ([\s\S]*) is not valid JSON$/, "Nieoczekiwany znak '$1' w JSON: $2"],
  [/^(?:Unexpected .+|Expected .+) in JSON at position (\d+)(?: \(line (\d+) column (\d+)\))?$/, (pozycja, wiersz, kolumna) => `Niepoprawny JSON na pozycji ${pozycja}${wiersz ? ` (wiersz ${wiersz}, kolumna ${kolumna})` : ''}`],
  [/^Cannot convert (undefined or null) to object$/, 'Nie można zamienić undefined ani null na obiekt'],
  [/^Cannot convert a Symbol value to a string$/, 'Nie można zamienić symbolu na napis'],
  [/^Cannot mix BigInt and other types, use explicit conversions$/, 'Nie można mieszać duża_liczba z innymi typami; przekonwertuj jawnie'],
  [/^Cannot add property (.+), object is not extensible$/, 'Nie można dodać właściwości $1: obiekt nie jest rozszerzalny'],
  [/^Cannot assign to read only property '(.*)' of (.*)$/, "Właściwość '$1' jest tylko do odczytu ($2)"],
  [/^Cannot delete property '(.*)' of (.*)$/, "Nie można usunąć właściwości '$1' ($2)"],
  [/^Cannot find module '(.*)'(?: imported from (.*))?$/, (moduł, skąd) => `Nie znaleziono modułu '${moduł}'${skąd ? ` importowanego z ${skąd}` : ''}`],
  [/^Cannot find package '(.*)' imported from (.*)$/, "Nie znaleziono paczki '$1' importowanej z $2"],
  [/^The requested module '(.*)' does not provide an export named '(.*)'$/, "Moduł '$1' nie eksportuje nazwy '$2'"],
  [/^ENOENT: no such file or directory, (\w+) '(.*)'$/, "ENOENT: nie ma takiego pliku ani katalogu ($1 '$2')"],
  [/^EACCES: permission denied, (\w+) '(.*)'$/, "EACCES: brak uprawnień ($1 '$2')"],
  [/^EEXIST: file already exists, (\w+) '(.*)'$/, "EEXIST: plik już istnieje ($1 '$2')"],
  [/^EISDIR: illegal operation on a directory, (\w+).*$/, 'EISDIR: to katalog, nie plik ($1)'],
  [/^ENOTDIR: not a directory, (\w+) '(.*)'$/, "ENOTDIR: to nie jest katalog ($1 '$2')"],
  [/^ENOTEMPTY: directory not empty, (\w+) '(.*)'$/, "ENOTEMPTY: katalog nie jest pusty ($1 '$2')"],
  [/^listen EADDRINUSE: address already in use (.*)$/, 'Adres $1 jest już zajęty'],
  [/^connect ECONNREFUSED (.*)$/, 'Połączenie odrzucone: $1'],
  [/^getaddrinfo ENOTFOUND (.*)$/, 'Nie znaleziono hosta $1'],
  [/^fetch failed$/, 'Żądanie sieciowe się nie powiodło'],
  [/^Invalid URL$/, 'Niepoprawny adres URL'],
  [/^This operation was aborted$/, 'Operację przerwano'],
  [/^The operation was aborted due to timeout$/, 'Operację przerwano po przekroczeniu limitu czasu'],
  [/^All promises were rejected$/, 'Wszystkie obietnice zostały odrzucone'],
];

/** The Polish text of a known runtime message; anything else is returned unchanged. */
export function przetłumaczKomunikat(komunikat: string): string {
  for (const [wzorzec, polski] of WZORCE) {
    const trafienie = wzorzec.exec(komunikat);
    if (!trafienie) continue;
    const części = trafienie.slice(1);
    return typeof polski === 'function' ? polski(...części) : polski.replace(/\$(\d)/g, (_, numer: string) => części[Number(numer) - 1] ?? '');
  }
  return komunikat;
}

/** Rewrites `message`, and the matching part of `stack`, of an error object in place. */
export function przetłumaczBłąd<T>(błąd: T): T {
  if (!(błąd instanceof Error)) return błąd;
  const angielski = błąd.message;
  const polski = przetłumaczKomunikat(angielski);
  if (polski === angielski) return błąd;
  const stos = błąd.stack;
  try {
    błąd.message = polski;
    // The stack is text rendered earlier; its first lines repeat the class and message.
    if (stos) {
      const typ = TYPY[błąd.name];
      let nowy = stos.replace(angielski, () => polski);
      if (typ) nowy = nowy.replace(`${błąd.name}: ${polski}`, () => `${typ}: ${polski}`);
      błąd.stack = nowy;
    }
  } catch {
    // Frozen errors keep their English text.
  }
  return błąd;
}
