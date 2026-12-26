// Plik generowany przez tools/generuj-wbudowane.mjs — nie edytuj ręcznie.
declare global {
namespace polskie {
interface We_ErrorOptions {
  przyczyna?: ErrorOptions['cause'];
}
interface We_RequestInit {
  treść?: RequestInit['body'];
  pamięćPodręczna?: RequestInit['cache'];
  daneUwierzytelniające?: RequestInit['credentials'];
  nagłówki?: RequestInit['headers'];
  integralność?: RequestInit['integrity'];
  podtrzymajPołączenie?: RequestInit['keepalive'];
  metoda?: RequestInit['method'];
  tryb?: RequestInit['mode'];
  priorytet?: RequestInit['priority'];
  przekierowanie?: RequestInit['redirect'];
  stronaOdsyłająca?: RequestInit['referrer'];
  politykaOdsyłacza?: RequestInit['referrerPolicy'];
  sygnał?: RequestInit['signal'];
  okno?: RequestInit['window'];
}
interface We_StructuredSerializeOptions {
  przenoszone?: StructuredSerializeOptions['transfer'];
}
}
}

export interface TypyGlobalne {
  AggregateError: {
    new(errors: Iterable<any>, message?: string): AggregateError;
    new(errors: Iterable<any>, message?: string, options?: (ErrorOptions | polskie.We_ErrorOptions)): AggregateError;
    (errors: Iterable<any>, message?: string): AggregateError;
    (errors: Iterable<any>, message?: string, options?: (ErrorOptions | polskie.We_ErrorOptions)): AggregateError;
  } & typeof AggregateError;
  Error: {
    new(message?: string): Error;
    new(message?: string, options?: (ErrorOptions | polskie.We_ErrorOptions)): Error;
    (message?: string): Error;
    (message?: string, options?: (ErrorOptions | polskie.We_ErrorOptions)): Error;
  } & typeof Error;
  RangeError: {
    new(message?: string): RangeError;
    new(message?: string, options?: (ErrorOptions | polskie.We_ErrorOptions)): RangeError;
    new(message?: string): Error;
    new(message?: string, options?: (ErrorOptions | polskie.We_ErrorOptions)): Error;
    (message?: string): RangeError;
    (message?: string, options?: (ErrorOptions | polskie.We_ErrorOptions)): RangeError;
    (message?: string): Error;
    (message?: string, options?: (ErrorOptions | polskie.We_ErrorOptions)): Error;
  } & typeof RangeError;
  ReferenceError: {
    new(message?: string): ReferenceError;
    new(message?: string, options?: (ErrorOptions | polskie.We_ErrorOptions)): ReferenceError;
    new(message?: string): Error;
    new(message?: string, options?: (ErrorOptions | polskie.We_ErrorOptions)): Error;
    (message?: string): ReferenceError;
    (message?: string, options?: (ErrorOptions | polskie.We_ErrorOptions)): ReferenceError;
    (message?: string): Error;
    (message?: string, options?: (ErrorOptions | polskie.We_ErrorOptions)): Error;
  } & typeof ReferenceError;
  SyntaxError: {
    new(message?: string): SyntaxError;
    new(message?: string, options?: (ErrorOptions | polskie.We_ErrorOptions)): SyntaxError;
    new(message?: string): Error;
    new(message?: string, options?: (ErrorOptions | polskie.We_ErrorOptions)): Error;
    (message?: string): SyntaxError;
    (message?: string, options?: (ErrorOptions | polskie.We_ErrorOptions)): SyntaxError;
    (message?: string): Error;
    (message?: string, options?: (ErrorOptions | polskie.We_ErrorOptions)): Error;
  } & typeof SyntaxError;
  TypeError: {
    new(message?: string): TypeError;
    new(message?: string, options?: (ErrorOptions | polskie.We_ErrorOptions)): TypeError;
    new(message?: string): Error;
    new(message?: string, options?: (ErrorOptions | polskie.We_ErrorOptions)): Error;
    (message?: string): TypeError;
    (message?: string, options?: (ErrorOptions | polskie.We_ErrorOptions)): TypeError;
    (message?: string): Error;
    (message?: string, options?: (ErrorOptions | polskie.We_ErrorOptions)): Error;
  } & typeof TypeError;
  URIError: {
    new(message?: string): URIError;
    new(message?: string, options?: (ErrorOptions | polskie.We_ErrorOptions)): URIError;
    new(message?: string): Error;
    new(message?: string, options?: (ErrorOptions | polskie.We_ErrorOptions)): Error;
    (message?: string): URIError;
    (message?: string, options?: (ErrorOptions | polskie.We_ErrorOptions)): URIError;
    (message?: string): Error;
    (message?: string, options?: (ErrorOptions | polskie.We_ErrorOptions)): Error;
  } & typeof URIError;
  fetch: {
    (input: RequestInfo | URL, init?: (RequestInit | polskie.We_RequestInit)): Promise<Response>;
    (input: string | URL | Request, init?: (RequestInit | polskie.We_RequestInit)): Promise<Response>;
  } & typeof fetch;
  structuredClone: {
    <T = any>(value: T, options?: (StructuredSerializeOptions | polskie.We_StructuredSerializeOptions)): T;
    <T>(value: T, options?: { transfer?: import("worker_threads").Transferable[] }): T;
  } & typeof structuredClone;
}

/** `Interfejs.polska` → linie deklaracji w `typy*.ts`. */
export const SYGNATURY: Record<string, string[]> = {
  "Array.naCiągLokalny": ["naCiągLokalny(): string;","naCiągLokalny(locales: string | string[], options?: (Intl.NumberFormatOptions | polskie.We_Intl_NumberFormatOptions) & (Intl.DateTimeFormatOptions | polskie.We_Intl_DateTimeFormatOptions)): string;"],
  "ReadonlyArray.naCiągLokalny": ["naCiągLokalny(): string;","naCiągLokalny(locales: string | string[], options?: (Intl.NumberFormatOptions | polskie.We_Intl_NumberFormatOptions) & (Intl.DateTimeFormatOptions | polskie.We_Intl_DateTimeFormatOptions)): string;"],
  "String.porównaj": ["porównaj(that: string): number;","porównaj(that: string, locales?: string | string[], options?: (Intl.CollatorOptions | polskie.We_Intl_CollatorOptions)): number;","porównaj(that: string, locales?: Intl.LocalesArgument, options?: (Intl.CollatorOptions | polskie.We_Intl_CollatorOptions)): number;"],
  "String.dopasuj": ["dopasuj(regexp: string | RegExp): (RegExpMatchArray & polskie.Wy_RegExpMatchArray) | null;","dopasuj(matcher: { [Symbol.match](string: string): RegExpMatchArray | null; }): (RegExpMatchArray & polskie.Wy_RegExpMatchArray) | null;"],
  "String.dopasujWszystkie": ["dopasujWszystkie(regexp: RegExp): RegExpStringIterator<(RegExpExecArray & polskie.Wy_RegExpExecArray)>;"],
  "Number.naCiągLokalny": ["naCiągLokalny(locales?: string | string[], options?: (Intl.NumberFormatOptions | polskie.We_Intl_NumberFormatOptions)): string;","naCiągLokalny(locales?: Intl.LocalesArgument, options?: (Intl.NumberFormatOptions | polskie.We_Intl_NumberFormatOptions)): string;"],
  "BigInt.naCiągLokalny": ["naCiągLokalny(locales?: Intl.LocalesArgument, options?: (BigIntToLocaleStringOptions | polskie.We_BigIntToLocaleStringOptions)): string;"],
  "ObjectConstructor.zdefiniujWłaściwość": ["zdefiniujWłaściwość<T>(o: T, p: PropertyKey, attributes: (PropertyDescriptor | polskie.We_PropertyDescriptor) & ThisType<any>): T;"],
  "ObjectConstructor.opisWłaściwości": ["opisWłaściwości(o: any, p: PropertyKey): (PropertyDescriptor & polskie.Wy_PropertyDescriptor) | undefined;"],
  "PromiseConstructor.wszystkieZakończone": ["wszystkieZakończone<T extends readonly unknown[] | []>(values: T): Promise<{ -readonly [P in keyof T]: ZPolami<PromiseSettledResult<Awaited<T[P]>>, { powód: 'reason'; wartość: 'value' }>; }>;","wszystkieZakończone<T>(values: Iterable<T | PromiseLike<T>>): Promise<ZPolami<PromiseSettledResult<Awaited<T>>, { powód: 'reason'; wartość: 'value' }>[]>;"],
  "PromiseConstructor.zRozstrzygaczami": ["zRozstrzygaczami<T>(): (PromiseWithResolvers<T> & polskie.Wy_PromiseWithResolvers<T>);"],
  "Date.naCiągLokalny": ["naCiągLokalny(): string;","naCiągLokalny(locales?: string | string[], options?: (Intl.DateTimeFormatOptions | polskie.We_Intl_DateTimeFormatOptions)): string;","naCiągLokalny(locales?: Intl.LocalesArgument, options?: (Intl.DateTimeFormatOptions | polskie.We_Intl_DateTimeFormatOptions)): string;"],
  "Date.naDatęLokalną": ["naDatęLokalną(): string;","naDatęLokalną(locales?: string | string[], options?: (Intl.DateTimeFormatOptions | polskie.We_Intl_DateTimeFormatOptions)): string;","naDatęLokalną(locales?: Intl.LocalesArgument, options?: (Intl.DateTimeFormatOptions | polskie.We_Intl_DateTimeFormatOptions)): string;"],
  "Date.naCzasLokalny": ["naCzasLokalny(): string;","naCzasLokalny(locales?: string | string[], options?: (Intl.DateTimeFormatOptions | polskie.We_Intl_DateTimeFormatOptions)): string;","naCzasLokalny(locales?: Intl.LocalesArgument, options?: (Intl.DateTimeFormatOptions | polskie.We_Intl_DateTimeFormatOptions)): string;"],
  "RegExp.wykonaj": ["wykonaj(string: string): (RegExpExecArray & polskie.Wy_RegExpExecArray) | null;"],
  "Generator.dalej": ["dalej(...[value]: [] | [TNext]): ZPolami<IteratorResult<T, TReturn>, { gotowe: 'done'; wartość: 'value' }>;"],
  "Generator.zakończ": ["zakończ(value: TReturn): ZPolami<IteratorResult<T, TReturn>, { gotowe: 'done'; wartość: 'value' }>;"],
  "Generator.rzuć": ["rzuć(e: any): ZPolami<IteratorResult<T, TReturn>, { gotowe: 'done'; wartość: 'value' }>;"],
  "Element.przewińDoWidoku": ["przewińDoWidoku(arg?: boolean | (ScrollIntoViewOptions | polskie.We_ScrollIntoViewOptions)): void;"],
  "Element.przewiń": ["przewiń(options?: (ScrollToOptions | polskie.We_ScrollToOptions)): void;","przewiń(x: number, y: number): void;"],
  "Element.przewińDo": ["przewińDo(options?: (ScrollToOptions | polskie.We_ScrollToOptions)): void;","przewińDo(x: number, y: number): void;"],
  "Element.przewińO": ["przewińO(options?: (ScrollToOptions | polskie.We_ScrollToOptions)): void;","przewińO(x: number, y: number): void;"],
  "HTMLElement.ustawFokus": ["ustawFokus(options?: (FocusOptions | polskie.We_FocusOptions)): void;"],
  "Document.utwórzElement": ["utwórzElement<K extends keyof HTMLElementTagNameMap>(tagName: K, options?: (ElementCreationOptions | polskie.We_ElementCreationOptions)): HTMLElementTagNameMap[K];","utwórzElement<K extends keyof HTMLElementDeprecatedTagNameMap>(tagName: K, options?: (ElementCreationOptions | polskie.We_ElementCreationOptions)): HTMLElementDeprecatedTagNameMap[K];","utwórzElement(tagName: string, options?: (ElementCreationOptions | polskie.We_ElementCreationOptions)): HTMLElement;"],
  "Document.utwórzElementNS": ["utwórzElementNS(namespaceURI: \"http://www.w3.org/1999/xhtml\", qualifiedName: string): HTMLElement;","utwórzElementNS<K extends keyof SVGElementTagNameMap>(namespaceURI: \"http://www.w3.org/2000/svg\", qualifiedName: K): SVGElementTagNameMap[K];","utwórzElementNS(namespaceURI: \"http://www.w3.org/2000/svg\", qualifiedName: string): SVGElement;","utwórzElementNS<K extends keyof MathMLElementTagNameMap>(namespaceURI: \"http://www.w3.org/1998/Math/MathML\", qualifiedName: K): MathMLElementTagNameMap[K];","utwórzElementNS(namespaceURI: \"http://www.w3.org/1998/Math/MathML\", qualifiedName: string): MathMLElement;","utwórzElementNS(namespaceURI: string | null, qualifiedName: string, options?: (ElementCreationOptions | polskie.We_ElementCreationOptions)): Element;","utwórzElementNS(namespace: string | null, qualifiedName: string, options?: string | (ElementCreationOptions | polskie.We_ElementCreationOptions)): Element;"],
  "Window.przewińDo": ["przewińDo(options?: (ScrollToOptions | polskie.We_ScrollToOptions)): void;","przewińDo(x: number, y: number): void;"],
  "Window.przewińO": ["przewińO(options?: (ScrollToOptions | polskie.We_ScrollToOptions)): void;","przewińO(x: number, y: number): void;"],
  "Buffer.naCiągLokalny": ["naCiągLokalny(): string;","naCiągLokalny(locales: string | string[], options?: (Intl.NumberFormatOptions | polskie.We_Intl_NumberFormatOptions)): string;"],
  "URLPattern.wykonaj": ["wykonaj(input?: string | (import(\"url\").URLPatternInit | polskie.We_URLPatternInit), baseURL?: string): (import(\"url\").URLPatternResult & polskie.Wy_URLPatternResult) | null;"],
  "URLPattern.testuj": ["testuj(input?: string | (import(\"url\").URLPatternInit | polskie.We_URLPatternInit), baseURL?: string): boolean;"],
};
