/** Pozostałe publiczne eksporty react-routera (wewnętrzne `UNSAFE_*` i `unstable_*` są w `niebezpieczne.ts`). */
export {
  IDLE_BLOCKER as BEZCZYNNA_BLOKADA,
  IDLE_FETCHER as BEZCZYNNY_POBIERACZ,
  IDLE_NAVIGATION as BEZCZYNNA_NAWIGACJA,
  Meta as Metadane,
  NavigationType as RodzajNawigacji,
  RouterContextProvider as DostawcaKontekstuTrasownika,
  createRequestHandler as utwórzObsługęŻądań,
  href as adresTrasy,
  isCookie as czyCiasteczko,
  isSession as czySesja,
  redirectDocument as przekierujDokument,
  renderMatches as renderujDopasowania,
  useAsyncError as useBłądOczekiwania,
  useAsyncValue as useWartośćOczekiwania,
  useInRouterContext as useWewnątrzTrasownika,
} from 'react-router';
