import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as oryginał from 'react-router';
import * as polskie from '../dist/index.js';

const NAZWY = [
  ['NIEBEZPIECZNE_DostawcaKontekstuOczekiwania', 'UNSAFE_AwaitContextProvider'],
  ['NIEBEZPIECZNE_KontekstTrasownikaDanych', 'UNSAFE_DataRouterContext'],
  ['NIEBEZPIECZNE_KontekstStanuTrasownikaDanych', 'UNSAFE_DataRouterStateContext'],
  ['NIEBEZPIECZNE_ImplementacjaOdpowiedziZBłędem', 'UNSAFE_ErrorResponseImpl'],
  ['NIEBEZPIECZNE_KontekstPobieraczy', 'UNSAFE_FetchersContext'],
  ['NIEBEZPIECZNE_KontekstFrameworka', 'UNSAFE_FrameworkContext'],
  ['NIEBEZPIECZNE_KontekstLokalizacji', 'UNSAFE_LocationContext'],
  ['NIEBEZPIECZNE_KontekstNawigacji', 'UNSAFE_NavigationContext'],
  ['NIEBEZPIECZNE_DomyślnaGłównaGranicaBłędówRSC', 'UNSAFE_RSCDefaultRootErrorBoundary'],
  ['NIEBEZPIECZNE_GranicaBłędówRemixa', 'UNSAFE_RemixErrorBoundary'],
  ['NIEBEZPIECZNE_KontekstTrasy', 'UNSAFE_RouteContext'],
  ['NIEBEZPIECZNE_TrybSerwera', 'UNSAFE_ServerMode'],
  ['NIEBEZPIECZNE_SymbolPrzekierowaniaPojedynczegoPobrania', 'UNSAFE_SingleFetchRedirectSymbol'],
  ['NIEBEZPIECZNE_KontekstPrzejściaWidoku', 'UNSAFE_ViewTransitionContext'],
  ['NIEBEZPIECZNE_ZWłaściwościamiKomponentu', 'UNSAFE_WithComponentProps'],
  ['NIEBEZPIECZNE_ZWłaściwościamiGranicyBłędów', 'UNSAFE_WithErrorBoundaryProps'],
  ['NIEBEZPIECZNE_ZWłaściwościamiZastępczegoNawodnienia', 'UNSAFE_WithHydrateFallbackProps'],
  ['NIEBEZPIECZNE_utwórzHistorięPrzeglądarki', 'UNSAFE_createBrowserHistory'],
  ['NIEBEZPIECZNE_utwórzTrasyKlienta', 'UNSAFE_createClientRoutes'],
  ['NIEBEZPIECZNE_utwórzTrasyKlientaBezOdświeżaniaPrzyHMR', 'UNSAFE_createClientRoutesWithHMRRevalidationOptOut'],
  ['NIEBEZPIECZNE_utwórzHistorięHaszową', 'UNSAFE_createHashHistory'],
  ['NIEBEZPIECZNE_utwórzHistorięWPamięci', 'UNSAFE_createMemoryHistory'],
  ['NIEBEZPIECZNE_utwórzTrasownik', 'UNSAFE_createRouter'],
  ['NIEBEZPIECZNE_odkodujPrzezTurboStream', 'UNSAFE_decodeViaTurboStream'],
  ['NIEBEZPIECZNE_pobierzDaneNawodnienia', 'UNSAFE_getHydrationData'],
  ['NIEBEZPIECZNE_pobierzFunkcjęUzupełnianiaTrasPrzyNawigacji', 'UNSAFE_getPatchRoutesOnNavigationFunction'],
  ['NIEBEZPIECZNE_pobierzStrategięPojedynczegoPobraniaTurboStream', 'UNSAFE_getTurboStreamSingleFetchDataStrategy'],
  ['NIEBEZPIECZNE_właściwościTrasyPrzyNawodnieniu', 'UNSAFE_hydrationRouteProperties'],
  ['NIEBEZPIECZNE_niezmiennik', 'UNSAFE_invariant'],
  ['NIEBEZPIECZNE_odwzorujWłaściwościTrasy', 'UNSAFE_mapRouteProperties'],
  ['NIEBEZPIECZNE_czyNawodnićŁadowarkęTrasy', 'UNSAFE_shouldHydrateRouteLoader'],
  ['NIEBEZPIECZNE_useOdkrywanieMgłyWojny', 'UNSAFE_useFogOFWarDiscovery'],
  ['NIEBEZPIECZNE_usePrzywracaniePrzewijania', 'UNSAFE_useScrollRestoration'],
  ['NIEBEZPIECZNE_zWłaściwościamiKomponentu', 'UNSAFE_withComponentProps'],
  ['NIEBEZPIECZNE_zWłaściwościamiGranicyBłędów', 'UNSAFE_withErrorBoundaryProps'],
  ['NIEBEZPIECZNE_zWłaściwościamiZastępczegoNawodnienia', 'UNSAFE_withHydrateFallbackProps'],
  ['niestabilne_TrasownikHistorii', 'unstable_HistoryRouter'],
  ['niestabilne_ustawHakiSerweraDeweloperskiego', 'unstable_setDevServerHooks'],
  ['niestabilne_useTrasa', 'unstable_useRoute'],
] as const;

test('wewnętrzne i niestabilne eksporty mają polskie nazwy', () => {
  for (const [polska, angielska] of NAZWY) {
    assert.notEqual(oryginał[angielska], undefined, angielska);
    assert.equal(polskie[polska], oryginał[angielska], polska);
  }
});

// Funkcje RSC przyjmują polskie klucze, więc to opakowania, a nie te same funkcje.
test('funkcje RSC przyjmują polskie klucze opcji', async () => {
  const odpowiedź = await polskie.niestabilne_trasujŻądanieSerweraRSC({
    żądanie: new Request('http://localhost/strona.rsc'),
    odpowiedźSerwera: new Response('dane', { headers: { 'content-type': 'text/x-component' } }),
    utwórzZeStrumienia: async () => ({}),
    renderujHtml: () => new ReadableStream(),
  });
  assert.equal(await odpowiedź.text(), 'dane');
  assert.equal(typeof polskie.niestabilne_TrasownikStatycznyRSC, 'function');
});
