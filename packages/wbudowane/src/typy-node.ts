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
      naCiągLokalny: Buffer['toLocaleString'];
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
}

export {};
