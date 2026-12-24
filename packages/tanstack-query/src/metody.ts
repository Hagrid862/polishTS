/** Polskie metody na prototypie `QueryClient`, więc mają je też klienci utworzeni przez inne biblioteki. */
import { QueryClient } from '@tanstack/react-query';

const METODY = {
  pobierzZapytanie: 'fetchQuery',
  pobierzZWyprzedzeniem: 'prefetchQuery',
  zapewnijDaneZapytania: 'ensureQueryData',
  pobierzDaneZapytania: 'getQueryData',
  ustawDaneZapytania: 'setQueryData',
  pobierzStanZapytania: 'getQueryState',
  unieważnijZapytania: 'invalidateQueries',
  odświeżZapytania: 'refetchQueries',
  anulujZapytania: 'cancelQueries',
  skasujZapytania: 'removeQueries',
  zresetujZapytania: 'resetQueries',
  wyczyść: 'clear',
} as const;

type Metody = typeof METODY;

declare module '@tanstack/react-query' {
  interface QueryClient {
    pobierzZapytanie: QueryClient[Metody['pobierzZapytanie']];
    pobierzZWyprzedzeniem: QueryClient[Metody['pobierzZWyprzedzeniem']];
    zapewnijDaneZapytania: QueryClient[Metody['zapewnijDaneZapytania']];
    pobierzDaneZapytania: QueryClient[Metody['pobierzDaneZapytania']];
    ustawDaneZapytania: QueryClient[Metody['ustawDaneZapytania']];
    pobierzStanZapytania: QueryClient[Metody['pobierzStanZapytania']];
    unieważnijZapytania: QueryClient[Metody['unieważnijZapytania']];
    odświeżZapytania: QueryClient[Metody['odświeżZapytania']];
    anulujZapytania: QueryClient[Metody['anulujZapytania']];
    skasujZapytania: QueryClient[Metody['skasujZapytania']];
    zresetujZapytania: QueryClient[Metody['zresetujZapytania']];
    wyczyść: QueryClient[Metody['wyczyść']];
  }
}

export function zainstalujMetody(): void {
  const prototyp = QueryClient.prototype as any;
  for (const [polska, angielska] of Object.entries(METODY)) {
    prototyp[polska] = function (this: any, ...argumenty: unknown[]) {
      return this[angielska](...argumenty);
    };
  }
}
