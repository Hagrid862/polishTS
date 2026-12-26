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
