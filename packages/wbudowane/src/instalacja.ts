/** Polish aliases are non-enumerable accessors: nothing that iterates, copies or serialises sees them. */
export type Aliasy = Record<string, string>;

/** A function stored as data somewhere on the chain. Accessors (`onabort`) are properties. */
function jestMetodą(obiekt: object, nazwa: string): boolean {
  for (let cel: object | null = obiekt; cel; cel = Object.getPrototypeOf(cel)) {
    const opis = Object.getOwnPropertyDescriptor(cel, nazwa);
    if (opis) return typeof opis.value === 'function';
  }
  return false;
}

/** `this.angielska`, read at call time, so subclasses and replaced methods keep working. */
export function zainstaluj(cel: object | undefined, aliasy: Aliasy): void {
  if (!cel) return;
  for (const [polska, angielska] of Object.entries(aliasy)) {
    // Somebody else's property of that name wins.
    if (Object.prototype.hasOwnProperty.call(cel, polska)) continue;
    Object.defineProperty(cel, polska, {
      configurable: true,
      enumerable: false,
      get(this: Record<string, unknown>) {
        return this[angielska];
      },
      set(this: Record<string, unknown>, wartość: unknown) {
        // Assigning over a property (`długość`, `tekst`, `przyczyna`) writes it; over a
        // method it gives this object its own member and leaves the English one alone.
        if (jestMetodą(this, angielska)) Object.defineProperty(this, polska, { configurable: true, enumerable: true, writable: true, value: wartość });
        else this[angielska] = wartość;
      },
    });
  }
}

/** Like `zainstaluj`, for members whose arguments need translating. */
export function zainstalujMetodę(cel: object | undefined, polska: string, metoda: (this: any, ...argumenty: any[]) => unknown): void {
  if (!cel || Object.prototype.hasOwnProperty.call(cel, polska)) return;
  Object.defineProperty(cel, polska, { configurable: true, enumerable: false, writable: true, value: metoda });
}
