/** @tanstack/react-query z polskimi nazwami. Opcje i wyniki hooków są te z biblioteki. */
// Import bez nazw zostaje w .d.ts, a z nim deklaracje polskich metod klienta.
import './metody.js';
import { zainstalujMetody } from './metody.js';

zainstalujMetody();

export {
  focusManager as menedżerFokusu,
  keepPreviousData as zachowajPoprzednieDane,
  onlineManager as menedżerSieci,
  skipToken as pomińZapytanie,
  useQueryClient as useKlientZapytań,
} from '@tanstack/react-query';

export type {
  QueryKey as KluczZapytania,
  UseMutationOptions as OpcjeUżyciaMutacji,
  UseMutationResult as WynikMutacji,
  UseQueryOptions as OpcjeUżyciaZapytania,
  UseQueryResult as WynikZapytania,
} from '@tanstack/react-query';
export * from './reszta.js';
export * from './klucze.js';
export * from './klasy.js';
export {
  DostawcaKlientaZapytań,
  GranicaNawodnienia,
  GranicaResetuBłędów,
  eksperymentalne_zapytanieStrumieniowane,
  nawodnij,
  odwodnij,
  odwodnijZapytanie,
  opcjeMutacji,
  opcjeZapytania,
  opcjeZapytaniaNieskończonego,
  useLiczbaMutacji,
  useLiczbaPobierań,
  usePobranieNieskończoneZWyprzedzeniem,
  usePobranieZWyprzedzeniem,
  useResetBłędów,
  useStanMutacji,
  useZapytania,
  useZapytaniaZawieszające,
  useZapytanieNieskończone,
  useZapytanieNieskończoneZawieszające,
  useZapytanieZawieszające,
} from './hooki.js';
export type * from './hooki.js';
export type * from './typy-pl.js';
