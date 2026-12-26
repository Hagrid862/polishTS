/** `relations` z pomocnikami `jeden` i `wiele` oraz polskimi kluczami ich opcji. */
import { DefaultLogger, relations } from 'drizzle-orm';
import type {
  AnyColumn,
  AnyTable,
  Equal,
  LogWriter,
  Many,
  One,
  Relation,
  RelationConfig,
  Relations,
  Table,
  TableRelationsHelpers,
} from 'drizzle-orm';
import { przełóż, zKluczami } from '@polishts/klucze';

const OPCJE_RELACJI = {
  pola: 'fields',
  odniesienia: 'references',
  nazwaRelacji: 'relationName',
} as const;

type Kolumny<N extends string> = [AnyColumn<{ tableName: N }>, ...AnyColumn<{ tableName: N }>[]];

/** Pomocniki `relacje(tabela, ({ jeden, wiele }) => ...)`; `one` i `many` też działają. */
export type PomocnikiRelacji<N extends string> = TableRelationsHelpers<N> & {
  jeden: TableRelationsHelpers<N>['one'] &
    (<D extends Table, K extends Kolumny<N>>(
      tabela: D,
      opcje: {
        pola: K;
        odniesienia: RelationConfig<N, D['_']['name'], K>['references'];
        nazwaRelacji?: string;
      },
    ) => One<D['_']['name'], Equal<K[number]['_']['notNull'], true>>);
  wiele: TableRelationsHelpers<N>['many'] &
    (<D extends Table>(tabela: D, opcje: { nazwaRelacji: string }) => Many<D['_']['name']>);
};

const zPolskimiOpcjami = <F extends (tabela: any, opcje?: any) => unknown>(pomocnik: F): F =>
  ((tabela: unknown, opcje?: unknown) => pomocnik(tabela, przełóż(opcje, OPCJE_RELACJI))) as F;

/** `relations`; obok `one` i `many` są `jeden` i `wiele`. @tłumaczy relations one many */
export function relacje<N extends string, R extends Record<string, Relation<any>>>(
  tabela: AnyTable<{ name: N }>,
  opis: (pomocniki: PomocnikiRelacji<N>) => R,
): Relations<N, R> {
  return relations<N, R>(tabela, (pomocniki) => {
    const jeden = zPolskimiOpcjami(pomocniki.one);
    const wiele = zPolskimiOpcjami(pomocniki.many);
    return opis({ one: jeden, many: wiele, jeden, wiele } as unknown as PomocnikiRelacji<N>);
  });
}

/** `new DefaultLogger({ pisarz })`. @tłumaczy DefaultLogger */
export const DziennikDomyślny = zKluczami(DefaultLogger, { argumenty: [{ pisarz: 'writer' }] }) as unknown as new (
  opcje?: { writer: LogWriter } | { pisarz: LogWriter },
) => DefaultLogger;
export type DziennikDomyślny = DefaultLogger;
