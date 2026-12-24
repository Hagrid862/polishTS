/** Przeglądarka z jsdom. Importuj przed Reactem i testowaną biblioteką. */
import globalJsdom from 'global-jsdom';

// `Request` z Node'a przyjmuje tylko sygnały z Node'a.
const { AbortController, AbortSignal } = globalThis;
globalJsdom(undefined, { url: 'http://localhost/' });
Object.assign(globalThis, { AbortController, AbortSignal, IS_REACT_ACT_ENVIRONMENT: true });
