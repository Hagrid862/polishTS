import { Buffer } from 'node:buffer';
import { EventEmitter } from 'node:events';
import { Server, Socket } from 'node:net';
import { Readable, Writable } from 'node:stream';
import { clearImmediate, clearTimeout, setImmediate, setTimeout } from 'node:timers';
import { ReadStream, WriteStream } from 'node:tty';
import type { Tabela } from './tabele.js';

export const TABELE_NODE: Record<string, Tabela> = {
  emiter: {
    typ: 'EventEmitter<T>',
    obiekt: () => EventEmitter.prototype,
    aliasy: {
      na: 'on', raz: 'once', wyłącz: 'off', emituj: 'emit', dodajNasłuch: 'addListener', usuńNasłuch: 'removeListener',
      dodajNaPoczątek: 'prependListener', razNaPoczątek: 'prependOnceListener', usuńWszystkieNasłuchy: 'removeAllListeners',
      ustawLimitNasłuchów: 'setMaxListeners', limitNasłuchów: 'getMaxListeners', nasłuchy: 'listeners',
      surowe: 'rawListeners', liczbaNasłuchów: 'listenerCount', nazwyZdarzeń: 'eventNames',
    },
  },
  bufor: {
    typ: 'Buffer',
    obiekt: () => Buffer.prototype,
    aliasy: {
      naCiąg: 'toString', naCiągLokalny: 'toLocaleString', naJSON: 'toJSON', równy: 'equals', porównaj: 'compare',
      kopiuj: 'copy', wytnij: 'slice', podwidok: 'subarray', wypełnij: 'fill', zapisz: 'write', zawiera: 'includes',
      indeks: 'indexOf', ostatniIndeks: 'lastIndexOf', zamieńBajty16: 'swap16', zamieńBajty32: 'swap32',
      zamieńBajty64: 'swap64',
    },
  },
  buforStatyczny: {
    typ: 'BufferConstructor',
    obiekt: () => Buffer,
    aliasy: {
      z: 'from', zElementów: 'of', zaalokuj: 'alloc', zaalokujBezZerowania: 'allocUnsafe',
      zaalokujPozaPulą: 'allocUnsafeSlow', złącz: 'concat', porównaj: 'compare', długośćBajtów: 'byteLength',
      jestBuforem: 'isBuffer', obsługujeKodowanie: 'isEncoding', skopiujBajtyZ: 'copyBytesFrom', rozmiarPuli: 'poolSize',
    },
  },
  // Prototypy czasomierzy widać tylko przez utworzony egzemplarz.
  czasomierz: {
    typ: 'NodeJS.Timeout',
    obiekt: () => {
      const czasomierz = setTimeout(() => {}, 0);
      clearTimeout(czasomierz);
      return Object.getPrototypeOf(czasomierz);
    },
    aliasy: {
      zamknij: 'close', maReferencję: 'hasRef', podtrzymajProces: 'ref', niePodtrzymujProcesu: 'unref', odśwież: 'refresh',
    },
  },
  zadanieNatychmiastowe: {
    typ: 'NodeJS.Immediate',
    obiekt: () => {
      const zadanie = setImmediate(() => {});
      clearImmediate(zadanie);
      return Object.getPrototypeOf(zadanie);
    },
    aliasy: { maReferencję: 'hasRef', podtrzymajProces: 'ref', niePodtrzymujProcesu: 'unref' },
  },
  // Klasy modułów `node:tty` i `node:net`, czyli m.in. `process.stdout` i gniazda serwerów.
  terminalOdczytu: {
    typ: 'tty.ReadStream', częściowa: true,
    obiekt: () => ReadStream.prototype,
    aliasy: { czySurowy: 'isRaw', ustawTrybSurowy: 'setRawMode' },
  },
  terminalZapisu: {
    typ: 'tty.WriteStream', częściowa: true,
    obiekt: () => WriteStream.prototype,
    aliasy: {
      wyczyśćWiersz: 'clearLine', wyczyśćEkranWDół: 'clearScreenDown', przenieśKursorDo: 'cursorTo', przesuńKursor: 'moveCursor',
      pobierzGłębięKolorów: 'getColorDepth', maKolory: 'hasColors', pobierzRozmiarOkna: 'getWindowSize',
      kolumny: 'columns', liczbaWierszy: 'rows',
    },
  },
  gniazdoSieciowe: {
    typ: 'net.Socket', częściowa: true,
    obiekt: () => Socket.prototype,
    aliasy: {
      zapisz: 'write', zakończ: 'end', podłącz: 'connect', zniszczWkrótce: 'destroySoon', zresetujIZniszcz: 'resetAndDestroy',
      ustawBezOpóźnienia: 'setNoDelay', ustawPodtrzymywanie: 'setKeepAlive', pobierzTypUsługi: 'getTypeOfService',
      ustawTypUsługi: 'setTypeOfService', adresKontaktowy: 'address', ustawLimitCzasu: 'setTimeout',
      adresyPróbowanePrzyWyborzeRodziny: 'autoSelectFamilyAttemptedAddresses', rozmiarBufora: 'bufferSize',
      odczytaneBajty: 'bytesRead', zapisaneBajty: 'bytesWritten', łączenie: 'connecting', oczekujący: 'pending',
      zniszczony: 'destroyed', adresLokalny: 'localAddress', portLokalny: 'localPort', rodzinaLokalna: 'localFamily',
      stanGotowości: 'readyState', adresZdalny: 'remoteAddress', rodzinaZdalna: 'remoteFamily', portZdalny: 'remotePort',
      limitCzasu: 'timeout',
    },
  },
  serwerSieciowy: {
    typ: 'net.Server', częściowa: true,
    obiekt: () => Server.prototype,
    aliasy: {
      nasłuchuj: 'listen', zamknij: 'close', adresKontaktowy: 'address', pobierzLiczbęPołączeń: 'getConnections',
      podtrzymajProces: 'ref', niePodtrzymujProcesu: 'unref', maksLiczbaPołączeń: 'maxConnections',
      liczbaPołączeń: 'connections', czyNasłuchuje: 'listening',
    },
  },
  wzorzecURL: {
    typ: 'URLPattern',
    obiekt: () => (globalThis as any).URLPattern?.prototype,
    aliasy: {
      wykonaj: 'exec', testuj: 'test', protokół: 'protocol', użytkownik: 'username', hasło: 'password',
      nazwaGospodarza: 'hostname', ścieżka: 'pathname', zapytanie: 'search', fragment: 'hash',
      zawieraGrupyWyrażeń: 'hasRegExpGroups',
    },
  },
};

/**
 * Składowe globalnych interfejsów strumieni (`NodeJS.ReadableStream`, `NodeJS.Socket`). Reszta klas
 * z modułów `node:stream` i `node:net` nie jest tu objęta, dlatego to osobna tabela.
 */
export const TABELE_STRUMIENI: Record<string, Tabela> = {
  strumieńOdczytu: {
    typ: 'NodeJS.ReadableStream',
    obiekt: () => Readable.prototype,
    aliasy: {
      czytelny: 'readable', odczytaj: 'read', ustawKodowanie: 'setEncoding', wstrzymaj: 'pause', wznów: 'resume',
      czyWstrzymany: 'isPaused', przekieruj: 'pipe', zatrzymajPrzekierowanie: 'unpipe', cofnij: 'unshift',
      opakujStrumień: 'wrap',
    },
  },
  // `Duplex.prototype` kopiuje metody `Writable` przy starcie, więc `node.ts` dodaje je tam osobno.
  strumieńZapisu: {
    typ: 'NodeJS.WritableStream',
    obiekt: () => Writable.prototype,
    aliasy: { zapisywalny: 'writable', zapisz: 'write', zakończ: 'end' },
  },
  gniazdo: {
    typ: 'NodeJS.Socket',
    obiekt: () => Socket.prototype,
    aliasy: { czyTerminal: 'isTTY' },
    opcjonalne: ['czyTerminal'],
  },
};

export const ZOSTAJE_NODE: Record<string, Record<string, string>> = {
  wzorzecURL: { port: 'to samo słowo po polsku' },
  emiter: { '_events _eventsCount _maxListeners': 'wnętrze Node.js' },
  bufor: {
    'readBigUInt64LE readBigUInt64BE readBigUint64LE readBigUint64BE readBigInt64LE readBigInt64BE readUIntLE readUInt32LE readUInt16LE readUInt8 readUIntBE readUInt32BE readUInt16BE readUintLE readUint32LE readUint16LE readUint8 readUintBE readUint32BE readUint16BE readIntLE readInt32LE readInt16LE readInt8 readIntBE readInt32BE readInt16BE readFloatLE readFloatBE readDoubleLE readDoubleBE': 'nazwy formatów binarnych',
    'writeBigUInt64LE writeBigUInt64BE writeBigUint64LE writeBigUint64BE writeBigInt64LE writeBigInt64BE writeUIntLE writeUInt32LE writeUInt16LE writeUInt8 writeUIntBE writeUInt32BE writeUInt16BE writeUintLE writeUint32LE writeUint16LE writeUint8 writeUintBE writeUint32BE writeUint16BE writeIntLE writeInt32LE writeInt16LE writeInt8 writeIntBE writeInt32BE writeInt16BE writeFloatLE writeFloatBE writeDoubleLE writeDoubleBE': 'nazwy formatów binarnych',
    'asciiSlice base64Slice base64urlSlice latin1Slice hexSlice ucs2Slice utf8Slice asciiWrite base64Write base64urlWrite latin1Write hexWrite ucs2Write utf8Write parent offset inspect': 'wnętrze Node.js',
  },
};
