// Wspólny słownik nazw: jedno znaczenie = jedno polskie słowo we wszystkich paczkach.
// `angielskie` to nazwy z bibliotek; każdą z nich paczka tłumaczy na `slowo`.

/** @type {{ slowo: string, angielskie: string[], znaczenie?: string }[]} */
export const SLOWNIK = [
  // HTTP, serwery
  { slowo: 'pobierz', angielskie: ['get', 'getBy'], znaczenie: 'HTTP GET, odczyt, który musi się udać' },
  { slowo: 'dodaj', angielskie: ['post', 'add', 'insert'] },
  { slowo: 'zastąp', angielskie: ['put', 'replace'] },
  { slowo: 'popraw', angielskie: ['patch', 'update'] },
  { slowo: 'skasuj', angielskie: ['delete'], znaczenie: '`usuń` to słowo kluczowe PolishTS' },
  { slowo: 'wszystkie', angielskie: ['all'] },
  { slowo: 'użyj', angielskie: ['use'] },
  { slowo: 'nasłuchuj', angielskie: ['listen'] },
  { slowo: 'wyślij', angielskie: ['send'] },
  { slowo: 'przekieruj', angielskie: ['redirect'] },
  { slowo: 'zakończ', angielskie: ['end', 'exit'] },
  { slowo: 'zamknij', angielskie: ['close'] },
  { slowo: 'treść', angielskie: ['body'] },
  { slowo: 'parametry', angielskie: ['params'] },
  { slowo: 'parametr', angielskie: ['param'] },
  { slowo: 'zapytanie', angielskie: ['query'] },
  { slowo: 'nagłówek', angielskie: ['header'] },
  { slowo: 'nagłówki', angielskie: ['headers'] },
  { slowo: 'metoda', angielskie: ['method'] },
  { slowo: 'ścieżka', angielskie: ['path'] },
  { slowo: 'żądanie', angielskie: ['req', 'request'] },
  { slowo: 'odpowiedź', angielskie: ['res', 'response'] },

  // Pliki i dane
  { slowo: 'czytaj', angielskie: ['read', 'readFile'] },
  { slowo: 'zapisz', angielskie: ['write', 'writeFile'] },
  { slowo: 'dopisz', angielskie: ['appendFile'] },
  { slowo: 'usuń', angielskie: ['rm', 'unlink'], znaczenie: 'usuwanie z dysku (dane i HTTP: `skasuj`)' },
  { slowo: 'kopiuj', angielskie: ['cp', 'copy'] },
  { slowo: 'przenieś', angielskie: ['rename', 'move'] },
  { slowo: 'wyczyść', angielskie: ['clear', 'mockClear'] },
  { slowo: 'zresetuj', angielskie: ['reset', 'mockReset'] },
  { slowo: 'przywróć', angielskie: ['restore', 'mockRestore'] },

  // Tworzenie, parsowanie, szukanie
  { slowo: 'utwórz', angielskie: ['create'], znaczenie: 'także przedrostek: createX = utwórzX' },
  { slowo: 'parsuj', angielskie: ['parse'], znaczenie: 'także przedrostek: parseX = parsujX' },
  { slowo: 'znajdź', angielskie: ['find', 'findBy'] },
  { slowo: 'poszukaj', angielskie: ['queryBy'], znaczenie: 'odczyt, który może nic nie zwrócić' },
  { slowo: 'wybierz', angielskie: ['select', 'selectOptions', 'pick'] },
  { slowo: 'pomiń', angielskie: ['skip', 'omit'] },
  { slowo: 'tylko', angielskie: ['only'] },

  // UI
  { slowo: 'renderuj', angielskie: ['render'] },
  { slowo: 'kliknij', angielskie: ['click'] },
  { slowo: 'wpisz', angielskie: ['type'] },
  { slowo: 'leniwy', angielskie: ['lazy'] },
  { slowo: 'zapamiętaj', angielskie: ['memo'] },

  // Schematy i typy
  { slowo: 'opcjonalny', angielskie: ['optional'] },
  { slowo: 'ciąg', angielskie: ['string'] },
  { slowo: 'liczba', angielskie: ['number'] },
  { slowo: 'logiczna', angielskie: ['boolean'] },
  { slowo: 'obiekt', angielskie: ['object'] },
  { slowo: 'tablica', angielskie: ['array'] },
  { slowo: 'minimum', angielskie: ['min'] },
  { slowo: 'maksimum', angielskie: ['max'] },
  { slowo: 'sprawdź', angielskie: ['expect', 'refine'] },
  { slowo: 'opisz', angielskie: ['describe'] },
  { slowo: 'przekształć', angielskie: ['transform'] },

  // Funkcje testowe i atrapy
  { slowo: 'funkcja', angielskie: ['fn'] },
  { slowo: 'szpieguj', angielskie: ['spyOn'] },
  { slowo: 'zawiera', angielskie: ['includes', 'toContain'] },
];

/** Przedrostki sprawdzane w nazwach złożonych, np. createRouter → utwórzTrasownik. */
export const PRZEDROSTKI = ['create', 'parse'];

/**
 * Istniejące publiczne API, które odbiegają od słownika. Nie zmieniamy ich; nowych nie dopisujemy
 * bez powodu. Klucz: "paczka angielskie polskie".
 */
export const WYJATKI = {
  'date-fns end koniec': '`end` to pole przedziału (rzeczownik), nie czynność',
  'redis unlink skasujWTle': '`UNLINK` kasuje w tle; `DEL` ma już słowo `skasuj`',
  'redis type rodzajKlucza': '`TYPE` zwraca rodzaj klucza, nie pisze na klawiaturze',
  'redis type rodzajWartości': '`JSON.TYPE` zwraca rodzaj wartości, nie pisze na klawiaturze',
  'vitest type rodzaj': '`type` kolektora to jego rodzaj, nie pisanie na klawiaturze',
  'vitest pick wybrane': '`expectTypeOf(...).pick` to typ `Pick`, po polsku `Wybrane`',
  'next type rodzaj': '`device.type` to rodzaj urządzenia, nie pisanie na klawiaturze',
  'react-hook-form type rodzaj': '`type` błędu pola to jego rodzaj (np. `required`), nie pisanie na klawiaturze',
  'react-hook-form Pick MetodyBezOpcji': 'lokalny typ pomocniczy, nie alias `Pick`',
  'react-hook-form Omit RegułyKontrolera': 'lokalny typ pomocniczy, nie alias `Omit`',
  'tanstack-query type rodzaj': '`type` w filtrach to rodzaj zapytań (`active`, `inactive`), nie pisanie na klawiaturze',
  'testing-library min zwięźle': 'opcja `min` wydruku włącza zwięzły zapis, to nie minimum',
  'react exit animacjaWyjścia': '`<ViewTransition exit>` to animacja, gdy element znika',
  'react update animacjaAktualizacji': '`<ViewTransition update>` to animacja przy zmianie, nie czynność',
  'react-router end doKońca': '`end` w dopasowaniu ścieżki to flaga „cała ścieżka do końca”',
  'react-router query odpytaj': '`staticHandler.query` wykonuje zapytanie, to czasownik',
  'react-router Omit Propsy': 'lokalny typ pomocniczy `Propsy`, nie alias `Omit`',
  'express unlink odwiąż': 'HTTP UNLINK odwiązuje zasoby, niczego nie usuwa z dysku',
  'express type typ': '`res.type` to Content-Type, nie pisanie na klawiaturze',
  'express request prototypŻądania': '`express.request` to prototyp, z którego dziedziczą żądania',
  'express response prototypOdpowiedzi': '`express.response` to prototyp, z którego dziedziczą odpowiedzi',
  'fastify type ustawTyp': '`reply.type` to Content-Type, nie pisanie na klawiaturze',
  'tanstack-query query zapytaj': '`QueryClient.query` wykonuje zapytanie, to czasownik',
  'react-router lazy leniwie': 'klucz trasy `lazy` mówi, że moduł ładuje się leniwie',
  'redis end koniec': 'nazwa zdarzenia jest rzeczownikiem; metoda to `zakończ`',
  'express get nagłówek': 'w Express `req.get(nazwa)` czyta nagłówek, to nie HTTP GET',
  'react use useZasób': 'hooki muszą zachować przedrostek `use`',
  'zod type rodzaj': '`schemat.type` to rodzaj schematu, nie pisanie na klawiaturze',
  'supertest type typ': '`type` to tu Content-Type, nie pisanie na klawiaturze',
  'nest get znajdź': '`app.get(klucz)` to wyszukanie w kontenerze DI',
  'nest type typ': '`type` w opcjach serializacji i pliku to typ (klasa lub Content-Type), nie pisanie na klawiaturze',
  'nest type rodzaj': '`type` w wersjonowaniu to rodzaj wersjonowania, nie pisanie na klawiaturze',
  'nest query zapytaj': 'metoda HTTP QUERY na adapterze, to czasownik',
  'express end koniecZakresu': 'opcja `end` to ostatni bajt zakresu pliku, nie czynność',
  'express redirect przekierowanie': 'opcja logiczna `redirect` to rzeczownik; metoda to `przekieruj`',
  'supertest redirect przekierowanie': 'pole logiczne odpowiedzi (status 3xx), to rzeczownik',
  'supertest unlink odwiąż': 'HTTP UNLINK odwiązuje zasoby, niczego nie usuwa z dysku',
  'fastify Request KlasaŻądania': 'opcja `inject` z własną klasą żądania',
  'node parse czytajJson': '`pliki.czytajJson` czyta plik i parsuje; nazwa mówi o czytaniu',
  'wbudowane type rodzajZdarzenia': '`Event.type` to rodzaj zdarzenia, nie pisanie na klawiaturze',
  'wbudowane click kliknięcie': 'nazwa zdarzenia jest rzeczownikiem; czynność to `kliknij`',
  'wbudowane reset zresetowanie': 'nazwa zdarzenia jest rzeczownikiem',
  'wbudowane end koniec': 'nazwa zdarzenia jest rzeczownikiem',
  'wbudowane close zamknięcie': 'nazwa zdarzenia jest rzeczownikiem',
  'wbudowane exit wyjście': 'nazwa zdarzenia jest rzeczownikiem',
  'wbudowane select zaznaczTekst': '`HTMLInputElement.select()` zaznacza tekst pola, niczego nie wybiera',
};
