/**
 * React Server Components: funkcje i komponent react-routera, które obok angielskich kluczy opcji
 * przyjmują polskie, także w obiektach przekazywanych do Twoich wywołań zwrotnych.
 */
import { createElement, type FunctionComponent } from 'react';
import * as router from 'react-router';
import type { unstable_matchRSCServerRequest, unstable_routeRSCServerRequest, unstable_RSCStaticRouterProps } from 'react-router';
import { przełóż, spolszcz, type Przełożone, type ZPolami, type ZPolskimi } from '@polishts/klucze';

const TRASOWANIE = {
  żądanie: 'request',
  odpowiedźSerwera: 'serverResponse',
  utwórzZeStrumienia: 'createFromReadableStream',
  renderujHtml: 'renderHTML',
  nawodnij: 'hydrate',
} as const;

const RENDEROWANIE = { przyBłędzie: 'onError', przyNagłówkach: 'onHeaders' } as const;

const DOPASOWANIE = {
  dozwolonePochodzeniaAkcji: 'allowedActionOrigins',
  utwórzZbiórOdwołańTymczasowych: 'createTemporaryReferenceSet',
  ścieżkaBazowa: 'basename',
  odkodujOdpowiedź: 'decodeReply',
  odkodujAkcję: 'decodeAction',
  odkodujStanFormularza: 'decodeFormState',
  kontekstŻądania: 'requestContext',
  wczytajAkcjęSerwera: 'loadServerAction',
  przyBłędzie: 'onError',
  żądanie: 'request',
  trasy: 'routes',
  odkrywanieTras: 'routeDiscovery',
  wygenerujOdpowiedź: 'generateResponse',
} as const;

const GENEROWANIE = { przyBłędzie: 'onError', odwołaniaTymczasowe: 'temporaryReferences' } as const;

type Trasowanie = Parameters<typeof unstable_routeRSCServerRequest>[0];
type Renderowanie = Parameters<Trasowanie['renderHTML']>;
export type OpcjeTrasowaniaRSC = Przełożone<Omit<Trasowanie, 'renderHTML'>, typeof TRASOWANIE> & {
  renderujHtml: (pobierzŁadunek: Renderowanie[0], opcje: ZPolami<Renderowanie[1], typeof RENDEROWANIE>) => ReturnType<Trasowanie['renderHTML']>;
};

/** `unstable_routeRSCServerRequest`. @tłumaczy unstable_routeRSCServerRequest */
export function niestabilne_trasujŻądanieSerweraRSC(opcje: OpcjeTrasowaniaRSC | Trasowanie): Promise<Response> {
  const angielskie = przełóż(opcje, TRASOWANIE) as unknown as Trasowanie;
  const renderuj = angielskie.renderHTML as (...argumenty: any[]) => ReturnType<Trasowanie['renderHTML']>;
  return router.unstable_routeRSCServerRequest({
    ...angielskie,
    renderHTML: (pobierzŁadunek, ustawienia) => renderuj(pobierzŁadunek, spolszcz(ustawienia, RENDEROWANIE)),
  });
}

type Dopasowanie = Parameters<typeof unstable_matchRSCServerRequest>[0];
type Generowanie = Parameters<Dopasowanie['generateResponse']>;
export type OpcjeDopasowaniaRSC = Przełożone<Omit<Dopasowanie, 'generateResponse'>, typeof DOPASOWANIE> & {
  wygenerujOdpowiedź: (dopasowanie: Generowanie[0], opcje: ZPolami<Generowanie[1], typeof GENEROWANIE>) => Response;
};

/** `unstable_matchRSCServerRequest`; istnieje tylko w warunku `react-server`. @tłumaczy unstable_matchRSCServerRequest */
export function niestabilne_dopasujŻądanieSerweraRSC(opcje: OpcjeDopasowaniaRSC | Dopasowanie): Promise<Response> {
  const dopasuj = (router as unknown as Record<string, typeof unstable_matchRSCServerRequest | undefined>)['unstable_matchRSCServerRequest'];
  if (!dopasuj) throw new Error('unstable_matchRSCServerRequest istnieje tylko w warunku `react-server`');
  const angielskie = przełóż(opcje, DOPASOWANIE) as unknown as Dopasowanie;
  return dopasuj({
    ...angielskie,
    generateResponse: (dopasowanie, ustawienia) => angielskie.generateResponse(dopasowanie, spolszcz(ustawienia, GENEROWANIE)),
  });
}

/** `unstable_RSCStaticRouter` z propem `pobierzŁadunek`. @tłumaczy unstable_RSCStaticRouter */
export const niestabilne_TrasownikStatycznyRSC: FunctionComponent<
  ZPolskimi<unstable_RSCStaticRouterProps, { pobierzŁadunek: 'getPayload' }>
> = (propsy) => createElement(router.unstable_RSCStaticRouter, przełóż(propsy, { pobierzŁadunek: 'getPayload' }) as unstable_RSCStaticRouterProps);
