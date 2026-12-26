/** Polskie nazwy zdarzeń rozumiane przez metody nasłuchu o polskich nazwach. Inne nazwy przechodzą bez zmian. */
export const ZDARZENIA_DOM = {
  kliknięcie: 'click', podwójneKliknięcie: 'dblclick', menuKontekstowe: 'contextmenu',
  wciśnięcieKlawisza: 'keydown', zwolnienieKlawisza: 'keyup', wpisywanie: 'input', zmiana: 'change',
  wysłanie: 'submit', zresetowanie: 'reset', fokus: 'focus', utrataFokusu: 'blur', załadowanie: 'load',
  przewinięcie: 'scroll', zmianaRozmiaru: 'resize', najechanie: 'mouseover', zjechanie: 'mouseout',
  wejścieKursora: 'mouseenter', wyjścieKursora: 'mouseleave', ruchMyszy: 'mousemove',
  wciśnięcieMyszy: 'mousedown', puszczenieMyszy: 'mouseup', przeciąganie: 'drag', upuszczenie: 'drop',
  wciśnięcieWskaźnika: 'pointerdown', puszczenieWskaźnika: 'pointerup', ruchWskaźnika: 'pointermove',
  dotknięcie: 'touchstart', koniecDotyku: 'touchend', koniecAnimacji: 'animationend', koniecPrzejścia: 'transitionend',
  gotowyDokument: 'DOMContentLoaded',
} as const;

export const ZDARZENIA_NODE = {
  błąd: 'error', dane: 'data', koniec: 'end', zamknięcie: 'close', zakończenie: 'finish', otwarcie: 'open',
  połączenie: 'connection', żądanie: 'request', odpowiedź: 'response', nasłuchiwanie: 'listening',
  opróżnienie: 'drain', czytelne: 'readable', wyjście: 'exit', limitCzasu: 'timeout', wiadomość: 'message',
} as const;

export function przełóżZdarzenie<T>(tabela: Record<string, string>, nazwa: T): T | string {
  return typeof nazwa === 'string' && Object.prototype.hasOwnProperty.call(tabela, nazwa) ? tabela[nazwa]! : nazwa;
}
