/**
 * Wewnętrzne i niestabilne eksporty react-routera. Mogą zniknąć w każdej wersji; polskie nazwy
 * zachowują ostrzeżenie w przedrostku.
 */
export {
  UNSAFE_AwaitContextProvider as NIEBEZPIECZNE_DostawcaKontekstuOczekiwania,
  UNSAFE_DataRouterContext as NIEBEZPIECZNE_KontekstTrasownikaDanych,
  UNSAFE_DataRouterStateContext as NIEBEZPIECZNE_KontekstStanuTrasownikaDanych,
  UNSAFE_ErrorResponseImpl as NIEBEZPIECZNE_ImplementacjaOdpowiedziZBłędem,
  UNSAFE_FetchersContext as NIEBEZPIECZNE_KontekstPobieraczy,
  UNSAFE_FrameworkContext as NIEBEZPIECZNE_KontekstFrameworka,
  UNSAFE_LocationContext as NIEBEZPIECZNE_KontekstLokalizacji,
  UNSAFE_NavigationContext as NIEBEZPIECZNE_KontekstNawigacji,
  UNSAFE_RSCDefaultRootErrorBoundary as NIEBEZPIECZNE_DomyślnaGłównaGranicaBłędówRSC,
  UNSAFE_RemixErrorBoundary as NIEBEZPIECZNE_GranicaBłędówRemixa,
  UNSAFE_RouteContext as NIEBEZPIECZNE_KontekstTrasy,
  UNSAFE_ServerMode as NIEBEZPIECZNE_TrybSerwera,
  UNSAFE_SingleFetchRedirectSymbol as NIEBEZPIECZNE_SymbolPrzekierowaniaPojedynczegoPobrania,
  UNSAFE_ViewTransitionContext as NIEBEZPIECZNE_KontekstPrzejściaWidoku,
  UNSAFE_WithComponentProps as NIEBEZPIECZNE_ZWłaściwościamiKomponentu,
  UNSAFE_WithErrorBoundaryProps as NIEBEZPIECZNE_ZWłaściwościamiGranicyBłędów,
  UNSAFE_WithHydrateFallbackProps as NIEBEZPIECZNE_ZWłaściwościamiZastępczegoNawodnienia,
  UNSAFE_createBrowserHistory as NIEBEZPIECZNE_utwórzHistorięPrzeglądarki,
  UNSAFE_createClientRoutes as NIEBEZPIECZNE_utwórzTrasyKlienta,
  UNSAFE_createClientRoutesWithHMRRevalidationOptOut as NIEBEZPIECZNE_utwórzTrasyKlientaBezOdświeżaniaPrzyHMR,
  UNSAFE_createHashHistory as NIEBEZPIECZNE_utwórzHistorięHaszową,
  UNSAFE_createMemoryHistory as NIEBEZPIECZNE_utwórzHistorięWPamięci,
  UNSAFE_createRouter as NIEBEZPIECZNE_utwórzTrasownik,
  UNSAFE_decodeViaTurboStream as NIEBEZPIECZNE_odkodujPrzezTurboStream,
  UNSAFE_getHydrationData as NIEBEZPIECZNE_pobierzDaneNawodnienia,
  UNSAFE_getPatchRoutesOnNavigationFunction as NIEBEZPIECZNE_pobierzFunkcjęUzupełnianiaTrasPrzyNawigacji,
  UNSAFE_getTurboStreamSingleFetchDataStrategy as NIEBEZPIECZNE_pobierzStrategięPojedynczegoPobraniaTurboStream,
  UNSAFE_hydrationRouteProperties as NIEBEZPIECZNE_właściwościTrasyPrzyNawodnieniu,
  UNSAFE_invariant as NIEBEZPIECZNE_niezmiennik,
  UNSAFE_mapRouteProperties as NIEBEZPIECZNE_odwzorujWłaściwościTrasy,
  UNSAFE_shouldHydrateRouteLoader as NIEBEZPIECZNE_czyNawodnićŁadowarkęTrasy,
  UNSAFE_useFogOFWarDiscovery as NIEBEZPIECZNE_useOdkrywanieMgłyWojny,
  UNSAFE_useScrollRestoration as NIEBEZPIECZNE_usePrzywracaniePrzewijania,
  UNSAFE_withComponentProps as NIEBEZPIECZNE_zWłaściwościamiKomponentu,
  UNSAFE_withErrorBoundaryProps as NIEBEZPIECZNE_zWłaściwościamiGranicyBłędów,
  UNSAFE_withHydrateFallbackProps as NIEBEZPIECZNE_zWłaściwościamiZastępczegoNawodnienia,
  unstable_HistoryRouter as niestabilne_TrasownikHistorii,
  unstable_setDevServerHooks as niestabilne_ustawHakiSerweraDeweloperskiego,
  unstable_useRoute as niestabilne_useTrasa,
} from 'react-router';

// Te istnieją tylko w typach albo w warunku `react-server`, więc poza nim mamy same typy.
export type {
  UNSAFE_DataWithResponseInit as NIEBEZPIECZNE_DaneZUstawieniamiOdpowiedzi,
  unstable_getRequest as niestabilne_pobierzŻądanie,
} from 'react-router';

export * from './rsc.js';
