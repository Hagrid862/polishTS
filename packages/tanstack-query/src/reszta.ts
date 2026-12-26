/** Pozostałe publiczne eksporty @tanstack/react-query. */
export {
  IsRestoringProvider as DostawcaStanuPrzywracania,
  Mutation as Mutacja,
  Query as Zapytanie,
  QueryClientContext as KontekstKlientaZapytań,
  defaultScheduler as domyślnyPlanista,
  defaultShouldDehydrateMutation as domyślnieOdwadniajMutację,
  defaultShouldDehydrateQuery as domyślnieOdwadniajZapytanie,
  environmentManager as menedżerŚrodowiska,
  hashKey as skrótKlucza,
  isCancelledError as czyBłądAnulowania,
  isServer as czySerwer,
  matchMutation as dopasujMutację,
  matchQuery as dopasujZapytanie,
  noop as nicNieRób,
  notifyManager as menedżerPowiadomień,
  partialMatchKey as częściowoDopasujKlucz,
  replaceEqualDeep as zastąpZmienione,
  shouldThrowError as czyRzucićBłąd,
  subscribeToSnapshot as subskrybujMigawkę,
  timeoutManager as menedżerLimitówCzasu,
  unsetMarker as znacznikBrakuUstawienia,
  useIsRestoring as useCzyPrzywracanie,
  dataTagErrorSymbol as symbolOznaczeniaBłędu,
  dataTagSymbol as symbolOznaczeniaDanych,
} from '@tanstack/react-query';
// W bibliotece to tylko typy: obiekty są pod `menedżerFokusu`, `menedżerSieci` i `menedżerLimitówCzasu`.
export type {
  FocusManager as MenedżerFokusu,
  OnlineManager as MenedżerSieci,
  TimeoutManager as MenedżerLimitówCzasu,
} from '@tanstack/react-query';
