/** @tanstack/react-query z polskimi nazwami. Opcje i wyniki hooków są te z biblioteki. */
// Import bez nazw zostaje w .d.ts, a z nim deklaracje polskich metod klienta.
import './metody.js';
import { zainstalujMetody } from './metody.js';

zainstalujMetody();

export {
  HydrationBoundary as GranicaNawodnienia,
  MutationCache as PamięćMutacji,
  QueryCache as PamięćZapytań,
  QueryClient as KlientZapytań,
  QueryClientProvider as DostawcaKlientaZapytań,
  QueryErrorResetBoundary as GranicaResetuBłędów,
  dehydrate as odwodnij,
  focusManager as menedżerFokusu,
  hydrate as nawodnij,
  infiniteQueryOptions as opcjeZapytaniaNieskończonego,
  keepPreviousData as zachowajPoprzednieDane,
  mutationOptions as opcjeMutacji,
  onlineManager as menedżerSieci,
  queryOptions as opcjeZapytania,
  skipToken as pomińZapytanie,
  useInfiniteQuery as useZapytanieNieskończone,
  useIsFetching as useLiczbaPobierań,
  useIsMutating as useLiczbaMutacji,
  useMutationState as useStanMutacji,
  usePrefetchQuery as usePobranieZWyprzedzeniem,
  useQueries as useZapytania,
  useQueryClient as useKlientZapytań,
  useQueryErrorResetBoundary as useResetBłędów,
  useSuspenseInfiniteQuery as useZapytanieNieskończoneZawieszające,
  useSuspenseQueries as useZapytaniaZawieszające,
  useSuspenseQuery as useZapytanieZawieszające,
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
export type * from './typy-pl.js';
