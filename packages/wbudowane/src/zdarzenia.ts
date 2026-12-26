/** Polskie nazwy zdarzeń rozumiane przez metody nasłuchu o polskich nazwach. Inne nazwy przechodzą bez zmian. */
export const ZDARZENIA_DOM = {
  kliknięcie: 'click', podwójneKliknięcie: 'dblclick', menuKontekstowe: 'contextmenu', kliknięciePomocnicze: 'auxclick',
  wciśnięcieKlawisza: 'keydown', zwolnienieKlawisza: 'keyup', naciśnięcieKlawisza: 'keypress', wpisywanie: 'input', przedWpisaniem: 'beforeinput', zmiana: 'change', niepoprawność: 'invalid',
  wysłanie: 'submit', zresetowanie: 'reset', daneFormularza: 'formdata',
  fokus: 'focus', utrataFokusu: 'blur', wejścieFokusu: 'focusin', wyjścieFokusu: 'focusout',
  załadowanie: 'load', wyładowanie: 'unload', przedWyładowaniem: 'beforeunload', przewinięcie: 'scroll', koniecPrzewijania: 'scrollend', zmianaRozmiaru: 'resize', obrótKółka: 'wheel',
  najechanie: 'mouseover', zjechanie: 'mouseout', wejścieKursora: 'mouseenter', wyjścieKursora: 'mouseleave', ruchMyszy: 'mousemove', wciśnięcieMyszy: 'mousedown', puszczenieMyszy: 'mouseup',
  przeciąganie: 'drag', upuszczenie: 'drop', początekPrzeciągania: 'dragstart', koniecPrzeciągania: 'dragend', wejściePrzeciągania: 'dragenter', wyjściePrzeciągania: 'dragleave', przeciąganieNad: 'dragover',
  wciśnięcieWskaźnika: 'pointerdown', puszczenieWskaźnika: 'pointerup', ruchWskaźnika: 'pointermove', wejścieWskaźnika: 'pointerenter', wyjścieWskaźnika: 'pointerleave', najechanieWskaźnikiem: 'pointerover', zjechanieWskaźnikiem: 'pointerout', anulowanieWskaźnika: 'pointercancel', surowaZmianaWskaźnika: 'pointerrawupdate',
  przechwycenieWskaźnika: 'gotpointercapture', utrataPrzechwyceniaWskaźnika: 'lostpointercapture', zmianaBlokadyKursora: 'pointerlockchange', błądBlokadyKursora: 'pointerlockerror',
  dotknięcie: 'touchstart', koniecDotyku: 'touchend', ruchDotyku: 'touchmove', anulowanieDotyku: 'touchcancel',
  początekAnimacji: 'animationstart', koniecAnimacji: 'animationend', powtórzenieAnimacji: 'animationiteration', anulowanieAnimacji: 'animationcancel',
  początekPrzejścia: 'transitionstart', koniecPrzejścia: 'transitionend', uruchomieniePrzejścia: 'transitionrun', anulowaniePrzejścia: 'transitioncancel',
  początekAnimacjiWebkit: 'webkitanimationstart', koniecAnimacjiWebkit: 'webkitanimationend', powtórzenieAnimacjiWebkit: 'webkitanimationiteration', koniecPrzejściaWebkit: 'webkittransitionend',
  początekKompozycji: 'compositionstart', zmianaKompozycji: 'compositionupdate', koniecKompozycji: 'compositionend',
  kopiowanie: 'copy', wycinanie: 'cut', wklejanie: 'paste', zaznaczenie: 'select', początekZaznaczania: 'selectstart', zmianaZaznaczenia: 'selectionchange',
  gotowyDokument: 'DOMContentLoaded', zmianaStanuGotowości: 'readystatechange', zmianaWidoczności: 'visibilitychange', zmianaPełnegoEkranu: 'fullscreenchange', błądPełnegoEkranu: 'fullscreenerror',
  przełączenie: 'toggle', przedPrzełączeniem: 'beforetoggle', przedDopasowaniem: 'beforematch', zmianaSlotu: 'slotchange', naruszeniePolitykiBezpieczeństwa: 'securitypolicyviolation',
  utrataKontekstu: 'contextlost', przywrócenieKontekstu: 'contextrestored', anulowanie: 'cancel',
  odtworzenie: 'play', odtwarzanie: 'playing', pauza: 'pause', oczekiwanie: 'waiting', możnaOdtwarzać: 'canplay', możnaOdtworzyćDoKońca: 'canplaythrough', zmianaCzasuTrwania: 'durationchange', opróżnienieMediów: 'emptied', koniecOdtwarzania: 'ended',
  załadowaneDane: 'loadeddata', załadowaneMetadane: 'loadedmetadata', początekŁadowania: 'loadstart', koniecŁadowania: 'loadend', postęp: 'progress', zmianaSzybkości: 'ratechange', przeszukano: 'seeked', przeszukiwanie: 'seeking',
  utknięcie: 'stalled', zawieszenie: 'suspend', zmianaCzasu: 'timeupdate', zmianaGłośności: 'volumechange', zaszyfrowane: 'encrypted', oczekiwanieNaKlucz: 'waitingforkey',
  wejścieWObrazWObrazie: 'enterpictureinpicture', wyjścieZObrazuWObrazie: 'leavepictureinpicture', zmianaNapisu: 'cuechange', wejście: 'enter', wyjście: 'exit',
  przerwanie: 'abort', błąd: 'error', limitCzasu: 'timeout', sukces: 'success', ukończenie: 'complete', zablokowanie: 'blocked', potrzebnaAktualizacja: 'upgradeneeded', zmianaWersji: 'versionchange',
  otwarcie: 'open', zamknięcie: 'close', zamykanie: 'closing', wiadomość: 'message', błądWiadomości: 'messageerror', połączenie: 'connect', łączenie: 'connecting', rozłączenie: 'disconnect',
  start: 'start', stop: 'stop', koniec: 'end', zakończenie: 'finish', wznowienie: 'resume', usunięcie: 'remove', zwolnienie: 'release', zdjęcie: 'dispose', aktualizacja: 'update', początekAktualizacji: 'updatestart', koniecAktualizacji: 'updateend', znalezionoAktualizację: 'updatefound',
  dostępneDane: 'dataavailable', kanałDanych: 'datachannel', niskiBufor: 'bufferedamountlow', ścieżka: 'track', dodanieŚcieżki: 'addtrack', usunięcieŚcieżki: 'removetrack', wyciszenie: 'mute', włączenieDźwięku: 'unmute',
  dodanieBuforaŹródła: 'addsourcebuffer', usunięcieBuforaŹródła: 'removesourcebuffer', zamknięcieŹródła: 'sourceclose', koniecŹródła: 'sourceended', otwarcieŹródła: 'sourceopen',
  ładowanie: 'loading', koniecWczytywaniaCzcionek: 'loadingdone', błądWczytywaniaCzcionek: 'loadingerror',
  granicaSłowa: 'boundary', znacznik: 'mark', zmianaGłosów: 'voiceschanged', przetwarzanieDźwięku: 'audioprocess', błądProcesora: 'processorerror', zmianaStanu: 'statechange', zdjęcieZKolejki: 'dequeue',
  zmianaStatusówKluczy: 'keystatuseschange', komunikatMIDI: 'midimessage', zmianaTonu: 'tonechange',
  kandydatICE: 'icecandidate', błądKandydataICE: 'icecandidateerror', zmianaStanuPołączeniaICE: 'iceconnectionstatechange', zmianaStanuZbieraniaICE: 'icegatheringstatechange', zmianaStanuPołączenia: 'connectionstatechange', zmianaStanuSygnalizacji: 'signalingstatechange', potrzebneNegocjacje: 'negotiationneeded', zmianaStanuZbierania: 'gatheringstatechange', zmianaWybranejParyKandydatów: 'selectedcandidatepairchange',
  zmianaDanychPłatnika: 'payerdetailchange', zmianaMetodyPłatności: 'paymentmethodchange', zmianaAdresuDostawy: 'shippingaddresschange', zmianaOpcjiDostawy: 'shippingoptionchange', pokazanie: 'show',
  zmianaKontrolera: 'controllerchange', zmianaUrządzeń: 'devicechange', ruchUrządzenia: 'devicemotion', orientacjaUrządzenia: 'deviceorientation', bezwzględnaOrientacjaUrządzenia: 'deviceorientationabsolute', zmianaOrientacji: 'orientationchange',
  podłączenieKontrolera: 'gamepadconnected', odłączenieKontrolera: 'gamepaddisconnected', zmianaHasha: 'hashchange', zmianaHistorii: 'popstate', zmianaMagazynu: 'storage', zmianaJęzyka: 'languagechange',
  połączenieSieciowe: 'online', brakSieci: 'offline', ukrycieStrony: 'pagehide', pokazanieStrony: 'pageshow', odsłonięcieStrony: 'pagereveal', zamianaStrony: 'pageswap',
  przedDrukowaniem: 'beforeprint', poDrukowaniu: 'afterprint', nieobsłużoneOdrzucenie: 'unhandledrejection', obsłużoneOdrzucenie: 'rejectionhandled', przepełnienieBuforaZasobów: 'resourcetimingbufferfull',
} as const;

export const ZDARZENIA_NODE = {
  błąd: 'error', dane: 'data', koniec: 'end', zamknięcie: 'close', zakończenie: 'finish', otwarcie: 'open',
  połączenie: 'connection', żądanie: 'request', odpowiedź: 'response', nasłuchiwanie: 'listening',
  opróżnienie: 'drain', czytelne: 'readable', wyjście: 'exit', limitCzasu: 'timeout', wiadomość: 'message',
} as const;

export function przełóżZdarzenie<T>(tabela: Record<string, string>, nazwa: T): T | string {
  return typeof nazwa === 'string' && Object.prototype.hasOwnProperty.call(tabela, nazwa) ? tabela[nazwa]! : nazwa;
}
