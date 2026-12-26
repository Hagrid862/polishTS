// Plik generowany przez generuj.ts — nie edytuj ręcznie.
import './typy.js';

declare global {
  namespace NodeJS {
    // Ograniczenie i wartość domyślna wypisane wprost, bo @types/node nie eksportuje ich nazw.
    interface EventEmitter<T extends Record<keyof T, any[]> | [never] = [never]> {
      na: EventEmitter<T>['on'];
      raz: EventEmitter<T>['once'];
      wyłącz: EventEmitter<T>['off'];
      emituj: EventEmitter<T>['emit'];
      dodajNasłuch: EventEmitter<T>['addListener'];
      usuńNasłuch: EventEmitter<T>['removeListener'];
      dodajNaPoczątek: EventEmitter<T>['prependListener'];
      razNaPoczątek: EventEmitter<T>['prependOnceListener'];
      usuńWszystkieNasłuchy: EventEmitter<T>['removeAllListeners'];
      ustawLimitNasłuchów: EventEmitter<T>['setMaxListeners'];
      limitNasłuchów: EventEmitter<T>['getMaxListeners'];
      nasłuchy: EventEmitter<T>['listeners'];
      surowe: EventEmitter<T>['rawListeners'];
      liczbaNasłuchów: EventEmitter<T>['listenerCount'];
      nazwyZdarzeń: EventEmitter<T>['eventNames'];
    }
  }
}

declare global {
    interface Buffer {
      naCiąg: Buffer['toString'];
      // @tłumaczy toLocaleString
      naCiągLokalny(): string;
      naCiągLokalny(locales: string | string[], options?: (Intl.NumberFormatOptions | polskie.We_Intl_NumberFormatOptions)): string;
      naJSON: Buffer['toJSON'];
      równy: Buffer['equals'];
      porównaj: Buffer['compare'];
      kopiuj: Buffer['copy'];
      wytnij: Buffer['slice'];
      podwidok: Buffer['subarray'];
      wypełnij: Buffer['fill'];
      zapisz: Buffer['write'];
      zawiera: Buffer['includes'];
      indeks: Buffer['indexOf'];
      ostatniIndeks: Buffer['lastIndexOf'];
      zamieńBajty16: Buffer['swap16'];
      zamieńBajty32: Buffer['swap32'];
      zamieńBajty64: Buffer['swap64'];
    }

    interface BufferConstructor {
      z: BufferConstructor['from'];
      zElementów: BufferConstructor['of'];
      zaalokuj: BufferConstructor['alloc'];
      zaalokujBezZerowania: BufferConstructor['allocUnsafe'];
      zaalokujPozaPulą: BufferConstructor['allocUnsafeSlow'];
      złącz: BufferConstructor['concat'];
      porównaj: BufferConstructor['compare'];
      długośćBajtów: BufferConstructor['byteLength'];
      jestBuforem: BufferConstructor['isBuffer'];
      obsługujeKodowanie: BufferConstructor['isEncoding'];
      skopiujBajtyZ: BufferConstructor['copyBytesFrom'];
      rozmiarPuli: BufferConstructor['poolSize'];
    }

    interface URLPattern {
      // @tłumaczy exec
      wykonaj(input?: string | (import("url").URLPatternInit | polskie.We_URLPatternInit), baseURL?: string): (import("url").URLPatternResult & polskie.Wy_URLPatternResult) | null;
      // @tłumaczy test
      testuj(input?: string | (import("url").URLPatternInit | polskie.We_URLPatternInit), baseURL?: string): boolean;
      protokół: URLPattern['protocol'];
      użytkownik: URLPattern['username'];
      hasło: URLPattern['password'];
      nazwaGospodarza: URLPattern['hostname'];
      ścieżka: URLPattern['pathname'];
      zapytanie: URLPattern['search'];
      fragment: URLPattern['hash'];
      zawieraGrupyWyrażeń: URLPattern['hasRegExpGroups'];
    }
}

declare global {
  namespace NodeJS {
    interface Timeout {
      zamknij: NodeJS.Timeout['close'];
      maReferencję: NodeJS.Timeout['hasRef'];
      podtrzymajProces: NodeJS.Timeout['ref'];
      niePodtrzymujProcesu: NodeJS.Timeout['unref'];
      odśwież: NodeJS.Timeout['refresh'];
    }

    interface Immediate {
      maReferencję: NodeJS.Immediate['hasRef'];
      podtrzymajProces: NodeJS.Immediate['ref'];
      niePodtrzymujProcesu: NodeJS.Immediate['unref'];
    }

    interface ReadableStream {
      czytelny: NodeJS.ReadableStream['readable'];
      odczytaj: NodeJS.ReadableStream['read'];
      ustawKodowanie: NodeJS.ReadableStream['setEncoding'];
      wstrzymaj: NodeJS.ReadableStream['pause'];
      wznów: NodeJS.ReadableStream['resume'];
      czyWstrzymany: NodeJS.ReadableStream['isPaused'];
      przekieruj: NodeJS.ReadableStream['pipe'];
      zatrzymajPrzekierowanie: NodeJS.ReadableStream['unpipe'];
      cofnij: NodeJS.ReadableStream['unshift'];
      opakujStrumień: NodeJS.ReadableStream['wrap'];
    }

    interface WritableStream {
      zapisywalny: NodeJS.WritableStream['writable'];
      zapisz: NodeJS.WritableStream['write'];
      zakończ: NodeJS.WritableStream['end'];
    }

    interface Socket {
      czyTerminal?: NodeJS.Socket['isTTY'];
    }

    interface ErrnoException {
      numerBłędu?: number | undefined;
      kod?: string | undefined;
      ścieżkaPliku?: string | undefined;
      wywołanieSystemowe?: string | undefined;
    }
  }
}

declare module 'tty' {
    interface ReadStream {
      czySurowy: ReadStream['isRaw'];
      ustawTrybSurowy: ReadStream['setRawMode'];
    }
    interface WriteStream {
      wyczyśćWiersz: WriteStream['clearLine'];
      wyczyśćEkranWDół: WriteStream['clearScreenDown'];
      przenieśKursorDo: WriteStream['cursorTo'];
      przesuńKursor: WriteStream['moveCursor'];
      pobierzGłębięKolorów: WriteStream['getColorDepth'];
      maKolory: WriteStream['hasColors'];
      pobierzRozmiarOkna: WriteStream['getWindowSize'];
      kolumny: WriteStream['columns'];
      liczbaWierszy: WriteStream['rows'];
    }
}

declare module 'net' {
    interface Socket {
      zapisz: Socket['write'];
      zakończ: Socket['end'];
      podłącz: Socket['connect'];
      zniszczWkrótce: Socket['destroySoon'];
      zresetujIZniszcz: Socket['resetAndDestroy'];
      ustawBezOpóźnienia: Socket['setNoDelay'];
      ustawPodtrzymywanie: Socket['setKeepAlive'];
      pobierzTypUsługi: Socket['getTypeOfService'];
      ustawTypUsługi: Socket['setTypeOfService'];
      adresKontaktowy: Socket['address'];
      ustawLimitCzasu: Socket['setTimeout'];
      adresyPróbowanePrzyWyborzeRodziny: Socket['autoSelectFamilyAttemptedAddresses'];
      rozmiarBufora: Socket['bufferSize'];
      odczytaneBajty: Socket['bytesRead'];
      zapisaneBajty: Socket['bytesWritten'];
      łączenie: Socket['connecting'];
      oczekujący: Socket['pending'];
      zniszczony: Socket['destroyed'];
      adresLokalny: Socket['localAddress'];
      portLokalny: Socket['localPort'];
      rodzinaLokalna: Socket['localFamily'];
      stanGotowości: Socket['readyState'];
      adresZdalny: Socket['remoteAddress'];
      rodzinaZdalna: Socket['remoteFamily'];
      portZdalny: Socket['remotePort'];
      limitCzasu: Socket['timeout'];
    }
    interface Server {
      nasłuchuj: Server['listen'];
      zamknij: Server['close'];
      adresKontaktowy: Server['address'];
      pobierzLiczbęPołączeń: Server['getConnections'];
      podtrzymajProces: Server['ref'];
      niePodtrzymujProcesu: Server['unref'];
      maksLiczbaPołączeń: Server['maxConnections'];
      liczbaPołączeń: Server['connections'];
      czyNasłuchuje: Server['listening'];
    }
}

// Klasy z modułu `stream` implementują interfejsy wyżej, więc dostają te same nazwy.
declare module 'stream' {
  interface Readable {
    czytelny: Readable['readable'];
    odczytaj: Readable['read'];
    ustawKodowanie: Readable['setEncoding'];
    wstrzymaj: Readable['pause'];
    wznów: Readable['resume'];
    czyWstrzymany: Readable['isPaused'];
    przekieruj: Readable['pipe'];
    zatrzymajPrzekierowanie: Readable['unpipe'];
    cofnij: Readable['unshift'];
    opakujStrumień: Readable['wrap'];
  }

  interface Writable {
    zapisywalny: Writable['writable'];
    zapisz: Writable['write'];
    zakończ: Writable['end'];
  }

  interface Duplex {
    zapisywalny: Duplex['writable'];
    zapisz: Duplex['write'];
    zakończ: Duplex['end'];
  }
}

export {};
