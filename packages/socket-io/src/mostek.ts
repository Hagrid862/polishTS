/** Funkcje dodane przez mostek: jeśli metoda należy do nich, użytkownik jej nie nadpisał. */
const MOSTKI = new WeakSet<Function>();
/** Dla każdej pary metod: obiekty, dla których trwa już nadpisana polska metoda. */
const TRWAJĄCE = new Map<string, WeakSet<object>>();

type Metoda = (this: any, ...argumenty: unknown[]) => unknown;

/**
 * Polskie nazwy metod, które podklasa może wywołać albo nadpisać. Angielska metoda woła polską,
 * gdy podklasa ją nadpisała, a `super.polska()` daje oryginał biblioteki. Mostek trafia na każdy
 * prototyp w łańcuchu, który ma daną metodę, więc działa też `super` w głębszych klasach.
 */
export function mostek(prototyp: object | null, tabela: Readonly<Record<string, string>>): void {
  for (let p: any = prototyp; p && p !== Object.prototype; p = Object.getPrototypeOf(p)) {
    for (const [polska, angielska] of Object.entries(tabela)) {
      if (!Object.hasOwn(p, angielska)) continue;
      const oryginał = p[angielska] as Metoda;
      if (typeof oryginał !== 'function' || MOSTKI.has(oryginał)) continue;
      const klucz = `${polska} ${angielska}`;
      const trwające = TRWAJĄCE.get(klucz) ?? new WeakSet<object>();
      TRWAJĄCE.set(klucz, trwające);
      const nadpisane = (metoda: unknown): metoda is Metoda => typeof metoda === 'function' && !MOSTKI.has(metoda);
      const polskaMetoda: Metoda = function (...argumenty) {
        const własna = this[angielska];
        return nadpisane(własna) && !trwające.has(this) ? własna.apply(this, argumenty) : oryginał.apply(this, argumenty);
      };
      const angielskaMetoda: Metoda = function (...argumenty) {
        const własna = this[polska];
        if (!nadpisane(własna) || trwające.has(this)) return oryginał.apply(this, argumenty);
        trwające.add(this);
        try {
          return własna.apply(this, argumenty);
        } finally {
          trwające.delete(this);
        }
      };
      MOSTKI.add(polskaMetoda).add(angielskaMetoda);
      Object.defineProperty(p, polska, { configurable: true, writable: true, value: polskaMetoda });
      Object.defineProperty(p, angielska, { configurable: true, writable: true, value: angielskaMetoda });
    }
  }
}
