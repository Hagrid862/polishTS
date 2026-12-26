/** Polskie komunikaty błędów axiosa. Zastępowane są tylko domyślne teksty samego axiosa. */

const TŁUMACZENIA: [RegExp, (...części: string[]) => string][] = [
  [/^Request failed with status code (\d+)$/, (kod) => `Żądanie nie powiodło się: kod statusu ${kod}`],
  [/^timeout of (\d+)ms exceeded$/, (ms) => `Przekroczono limit czasu ${ms} ms`],
  [/^canceled$/, () => 'Żądanie anulowane'],
  [/^Network Error$/, () => 'Błąd sieci'],
  [/^Request aborted$/, () => 'Żądanie przerwane'],
  [/^stream has been aborted$/, () => 'Strumień został przerwany'],
  [/^Maximum number of redirects exceeded$/, () => 'Przekroczono maksymalną liczbę przekierowań'],
  [/^maxContentLength size of (-?\d+) exceeded$/, (ile) => `Odpowiedź przekracza maksymalny rozmiar ${ile} bajtów`],
  [/^Request body larger than maxBodyLength limit$/, () => 'Treść żądania przekracza maksymalny rozmiar'],
  [/^Invalid URL(.*)$/, (reszta) => `Nieprawidłowy adres URL${reszta}`],
  [/^Unsupported protocol (.*?):?$/, (protokół) => `Nieobsługiwany protokół ${protokół}`],
  [/^connect ECONNREFUSED (.*)$/, (adres) => `Połączenie odrzucone: ${adres}`],
  [/^getaddrinfo ENOTFOUND (.*)$/, (host) => `Nie znaleziono hosta: ${host}`],
  [/^socket hang up$/, () => 'Serwer zerwał połączenie'],
];

export function przetłumaczKomunikat(komunikat: string): string {
  for (const [wzorzec, tłumaczenie] of TŁUMACZENIA) {
    const trafienie = wzorzec.exec(komunikat);
    if (trafienie) return tłumaczenie(...trafienie.slice(1));
  }
  return komunikat;
}
