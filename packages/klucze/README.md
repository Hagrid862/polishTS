# @polishts/klucze

Wspólny mechanizm paczek PolishTS: polskie klucze opcji i pola wyników. Zwykle nie instalujesz go sam.

```ts
import { przełóż, spolszcz, zKluczami, type Przełożone } from '@polishts/klucze';
```

- `przełóż(opcje, { polska: 'angielska' })`: kopia z angielskimi kluczami,
- `spolszcz(wynik, tabela)`: niewyliczalne polskie pola na wyniku,
- `zKluczami(funkcja, { argumenty, wynik })`: funkcja lub klasa, która robi jedno i drugie,
- typy `Przełożone`, `ZPolskimi` i `ZPolami`.

Angielskie nazwy nadal działają i mają pierwszeństwo.
