/**
 * Polskie nazwy w czasie działania: atrybuty w `utwórzElement` i `sklonujElement`, `bieżąca`
 * w referencjach oraz `właściwości`, `kontekst` i `ustawStan` w komponentach klasowych.
 */
import * as React from 'react';
import {
  cloneElement,
  createElement,
  useRef,
  type AllHTMLAttributes,
  type Attributes,
  type ReactElement,
  type ReactNode,
  type RefObject,
} from 'react';
import { ATRYBUTY, czyElementWbudowany, type Atrybuty } from '@polishts/core/atrybuty';
import { przełóż, spolszcz, type ZPolskimi } from '@polishts/klucze';

export { ATRYBUTY as ATRYBUTY_ELEMENTÓW } from '@polishts/core/atrybuty';

const atrybuty = (typ: unknown, właściwości: unknown): any =>
  (typeof typ === 'string' && czyElementWbudowany(typ) ? przełóż(właściwości, ATRYBUTY) : właściwości);

/** `createElement`; na elementach wbudowanych przyjmuje też polskie atrybuty. @tłumaczy createElement */
export const utwórzElement = ((typ: any, właściwości?: unknown, ...dzieci: ReactNode[]) =>
  createElement(typ, atrybuty(typ, właściwości), ...dzieci)) as typeof createElement;

/** `cloneElement`; dla elementu wbudowanego przyjmuje też polskie atrybuty. @tłumaczy cloneElement */
export const sklonujElement = ((element: ReactElement, właściwości?: unknown, ...dzieci: ReactNode[]) =>
  cloneElement(element, atrybuty(element?.type, właściwości), ...dzieci)) as typeof cloneElement
  & ((element: ReactElement, właściwości: ZPolskimi<AllHTMLAttributes<Element>, Atrybuty> & Attributes, ...dzieci: ReactNode[]) => ReactElement);

const POLA_REFERENCJI = { bieżąca: 'current' } as const;

/** Referencja utworzona przez `useReferencja` albo `utwórzReferencję`: `current` to też `bieżąca`. */
export type ReferencjaZBieżącą<T> = RefObject<T> & { bieżąca: T };

/** `useRef`. @tłumaczy useRef */
export function useReferencja<T>(początkowa: T): ReferencjaZBieżącą<T>;
export function useReferencja<T>(początkowa: T | null): ReferencjaZBieżącą<T | null>;
export function useReferencja<T>(początkowa: T | undefined): ReferencjaZBieżącą<T | undefined>;
export function useReferencja(początkowa: unknown): unknown {
  return spolszcz(useRef(początkowa), POLA_REFERENCJI);
}

/** `createRef`. @tłumaczy createRef */
export function utwórzReferencję<T>(): ReferencjaZBieżącą<T | null> {
  // Jak `createRef`: zapieczętowany obiekt `{ current: null }`, tu z dodatkową nazwą.
  return Object.seal(spolszcz({ current: null }, POLA_REFERENCJI)) as ReferencjaZBieżącą<T | null>;
}

const POLA_KOMPONENTU = {
  właściwości: 'props',
  kontekst: 'context',
  ustawStan: 'setState',
  wymuśOdświeżenie: 'forceUpdate',
} as const;

declare module 'react' {
  // `state` zostaje: React czyta to pole instancji, także zapisane jako pole klasy.
  interface Component<P, S, SS> {
    readonly właściwości: this['props'];
    kontekst: this['context'];
    ustawStan: this['setState'];
    wymuśOdświeżenie: this['forceUpdate'];
  }
}

// W warunku `react-server` klasy komponentów nie istnieją.
const { Component } = React;
if (Component) spolszcz(Component.prototype, POLA_KOMPONENTU);
