import { Buffer } from 'node:buffer';
import { EventEmitter } from 'node:events';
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
};

export const ZOSTAJE_NODE: Record<string, Record<string, string>> = {
  emiter: { '_events _eventsCount _maxListeners': 'wnętrze Node.js' },
  bufor: {
    'readBigUInt64LE readBigUInt64BE readBigUint64LE readBigUint64BE readBigInt64LE readBigInt64BE readUIntLE readUInt32LE readUInt16LE readUInt8 readUIntBE readUInt32BE readUInt16BE readUintLE readUint32LE readUint16LE readUint8 readUintBE readUint32BE readUint16BE readIntLE readInt32LE readInt16LE readInt8 readIntBE readInt32BE readInt16BE readFloatLE readFloatBE readDoubleLE readDoubleBE': 'nazwy formatów binarnych',
    'writeBigUInt64LE writeBigUInt64BE writeBigUint64LE writeBigUint64BE writeBigInt64LE writeBigInt64BE writeUIntLE writeUInt32LE writeUInt16LE writeUInt8 writeUIntBE writeUInt32BE writeUInt16BE writeUintLE writeUint32LE writeUint16LE writeUint8 writeUintBE writeUint32BE writeUint16BE writeIntLE writeInt32LE writeInt16LE writeInt8 writeIntBE writeInt32BE writeInt16BE writeFloatLE writeFloatBE writeDoubleLE writeDoubleBE': 'nazwy formatów binarnych',
    'asciiSlice base64Slice base64urlSlice latin1Slice hexSlice ucs2Slice utf8Slice asciiWrite base64Write base64urlWrite latin1Write hexWrite ucs2Write utf8Write parent offset inspect': 'wnętrze Node.js',
  },
};
