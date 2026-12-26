import { globalna, zainstalujOpakowanie, type Składowa } from './opcje.js';

/** Polskie aliasy to niewyliczalne akcesory: nie widzi ich iterowanie, kopiowanie ani serializacja. */
export type Aliasy = Record<string, string>;

/** Funkcja zapisana jako dana gdzieś w łańcuchu prototypów. Akcesory (`onabort`) to właściwości. */
function jestMetodą(obiekt: object, nazwa: string): boolean {
  for (let cel: object | null = obiekt; cel; cel = Object.getPrototypeOf(cel)) {
    const opis = Object.getOwnPropertyDescriptor(cel, nazwa);
    if (opis) return typeof opis.value === 'function';
  }
  return false;
}

/** `this.angielska` czytane w chwili wywołania, więc podklasy i podmienione metody nadal działają. */
export function zainstaluj(cel: object | undefined, aliasy: Aliasy): void {
  if (!cel) return;
  for (const [polska, angielska] of Object.entries(aliasy)) {
    // Cudza właściwość o tej nazwie ma pierwszeństwo.
    if (Object.prototype.hasOwnProperty.call(cel, polska)) continue;
    Object.defineProperty(cel, polska, {
      configurable: true,
      enumerable: false,
      get(this: Record<string, unknown>) {
        return this[angielska];
      },
      set(this: Record<string, unknown>, wartość: unknown) {
        // Przypisanie do właściwości (`długość`, `tekst`, `przyczyna`) zapisuje ją; przypisanie do
        // metody daje temu obiektowi własne pole i nie rusza angielskiego.
        if (jestMetodą(this, angielska)) Object.defineProperty(this, polska, { configurable: true, enumerable: true, writable: true, value: wartość });
        else this[angielska] = wartość;
      },
    });
  }
}

/** Jak `zainstaluj`, dla członków, których argumenty trzeba przełożyć. */
export function zainstalujMetodę(cel: object | undefined, polska: string, metoda: (this: any, ...argumenty: any[]) => unknown): void {
  if (!cel || Object.prototype.hasOwnProperty.call(cel, polska)) return;
  Object.defineProperty(cel, polska, { configurable: true, enumerable: false, writable: true, value: metoda });
}

const pary = (napis: string): Aliasy => Object.fromEntries(napis.split(' ').filter(Boolean).map((para) => para.split(':') as [string, string]));

function cel(ścieżka: string): object | undefined {
  if (ścieżka.startsWith('=')) return UKRYTE[ścieżka.slice(1)]?.();
  const prototyp = ścieżka.endsWith('#');
  let obiekt: any = globalThis;
  for (const człon of (prototyp ? ścieżka.slice(0, -1) : ścieżka).split('.')) obiekt = obiekt?.[człon];
  const wynik = prototyp ? obiekt?.prototype : obiekt;
  // Do `Object.prototype` nic nie dodajemy.
  return wynik === Object.prototype ? undefined : wynik;
}

/** Prototypy, których nie da się wskazać nazwą globalną. */
const UKRYTE: Record<string, () => object> = {
  ArrayIterator: () => Object.getPrototypeOf([][Symbol.iterator]()),
  MapIterator: () => Object.getPrototypeOf(new Map()[Symbol.iterator]()),
  SetIterator: () => Object.getPrototypeOf(new Set()[Symbol.iterator]()),
  StringIterator: () => Object.getPrototypeOf(''[Symbol.iterator]()),
  Generator: () => Object.getPrototypeOf(function* () {}).prototype,
  AsyncGenerator: () => Object.getPrototypeOf(async function* () {}).prototype,
  GPUError: () => (globalThis as any).GPUError?.prototype,
};

/** Członkowie z `gen-opcje-*.ts`, którzy biorą albo zwracają zwykłe obiekty. Przed zwykłymi aliasami. */
export function zainstalujOpakowania(wpisy: [string, string, string, ...Składowa][]): void {
  for (const [ścieżka, polska, angielska, ...opis] of wpisy) zainstalujOpakowanie(cel(ścieżka), polska, angielska, opis);
}

/** Tabele z `gen-tabele-*.ts`: składowe na obiektach i żywe nazwy zmiennych globalnych. */
export function zainstalujWygenerowane(cele: [string, string][], zmienne: string): void {
  for (const [ścieżka, aliasy] of cele) {
    const obiekt = cel(ścieżka);
    if (obiekt) zainstaluj(obiekt, pary(aliasy));
  }
  for (const [polska, angielska] of Object.entries(pary(zmienne))) {
    if (polska in globalThis) continue;
    Object.defineProperty(globalThis, polska, {
      configurable: true,
      enumerable: false,
      get: () => globalna(angielska),
      set: (wartość: unknown) => {
        (globalThis as any)[angielska] = wartość;
      },
    });
  }
}
