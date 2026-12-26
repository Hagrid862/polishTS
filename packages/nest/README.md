# @polishts/nest

NestJS z polskimi nazwami. Pod spodem to zwykły Nest, więc działa każdy moduł, strażnik i potok.

```ts
importuj { Moduł, Kontroler, Wstrzykiwalny, Pobierz, Dodaj, Treść, uruchom } z "@polishts/nest";

@Wstrzykiwalny()
klasa OsobyUsługa {
  lista: ciąg[] = [];
}

@Kontroler("osoby")
klasa OsobyKontroler {
  konstruktor(prywatny modyfikator usługa: OsobyUsługa) {}

  @Pobierz()
  wszystkie() {
    zwróć ten.usługa.lista;
  }

  @Dodaj()
  nowaOsoba(@Treść() dane: { imie: ciąg }) {
    ten.usługa.lista.push(dane.imie);
    zwróć ten.usługa.lista;
  }
}

@Moduł({ kontrolery: [OsobyKontroler], dostawcy: [OsobyUsługa] })
klasa GłównyModuł {}

oczekuj uruchom(GłównyModuł, 3000);
```

## Instalacja

```sh
npm install @polishts/nest @nestjs/common @nestjs/core @nestjs/platform-express reflect-metadata rxjs typescript
```

## Uruchomienie i budowanie

```sh
pltsnest serwer.plts             # uruchamia bez budowania
pltsnest buduj src dist          # kompiluje .plts do .js
node --enable-source-maps dist/serwer.js
```

Można też użyć `node --import @polishts/nest/register serwer.plts`.

Nie używaj do aplikacji Nest polecenia `pltsn` ani `@polishts/node/register`: korzystają z esbuild, który nie zapisuje metadanych dekoratorów, więc wstrzykiwanie zależności nie działa.

## Nazwy

| PolishTS | Nest |
|---|---|
| `Moduł`, `Kontroler`, `Wstrzykiwalny`, `Wstrzyknij`, `Globalny`, `Opcjonalny` | `Module`, `Controller`, `Injectable`, `Inject`, `Global`, `Optional` |
| `odwołanieWprzód` | `forwardRef` |
| `importy`, `kontrolery`, `dostawcy`, `eksporty` | `imports`, `controllers`, `providers`, `exports` |
| `Pobierz`, `Dodaj`, `Zastąp`, `Popraw`, `Skasuj`, `Wszystkie` | `Get`, `Post`, `Put`, `Patch`, `Delete`, `All` |
| `Treść`, `Parametr`, `Zapytanie`, `Nagłówki`, `Żądanie`, `Odpowiedź` | `Body`, `Param`, `Query`, `Headers`, `Req`, `Res` |
| `KodHttp`, `UstawNagłówek`, `Przekieruj`, `Status` | `HttpCode`, `Header`, `Redirect`, `HttpStatus` |
| `UżyjStrażników`, `UżyjPotoków`, `UżyjFiltrów`, `UżyjPrzechwytywaczy`, `Przechwyć` | `UseGuards`, `UsePipes`, `UseFilters`, `UseInterceptors`, `Catch` |
| `ParsujLiczbęCałkowitą`, `ParsujLiczbę`, `ParsujLogiczną`, `ParsujUUID`, `WartośćDomyślna`, `PotokWalidacji` | `ParseIntPipe`, `ParseFloatPipe`, `ParseBoolPipe`, `ParseUUIDPipe`, `DefaultValuePipe`, `ValidationPipe` |
| `WyjątekHttp`, `BłędneŻądanie`, `BrakUwierzytelnienia`, `BrakDostępu`, `NieZnaleziono` | `HttpException`, 400, 401, 403, 404 |
| `NiedozwolonaMetoda`, `Konflikt`, `NieprzetwarzalnaTreść`, `BłądSerwera`, `UsługaNiedostępna` | 405, 409, 422, 500, 503 |
| `Potok`, `Strażnik`, `FiltrWyjątków`, `Przechwytywacz`, `Pośrednik` | `PipeTransform`, `CanActivate`, `ExceptionFilter`, `NestInterceptor`, `NestMiddleware` |
| `PrzyStarcieModułu`, `PrzyZamknięciuModułu`, `Dziennik` | `OnModuleInit`, `OnModuleDestroy`, `Logger` |
| `utwórzAplikację`, `uruchom` | `NestFactory.create` (+ `listen`) |
| `nasłuchuj`, `zamknij`, `znajdź`, `adres` | `listen`, `close`, `get`, `getUrl` |
| `ustawPrefiks`, `użyjGlobalnychPotoków`, `włączCors` | `setGlobalPrefix`, `useGlobalPipes`, `enableCors` |

Nazwy metod narzucane przez Nest (`canActivate`, `transform`, `onModuleInit` itd.) oraz pola dostawców (`provide`, `useClass`) zostają angielskie.

## Opcje po polsku

| Gdzie | Klucze |
|---|---|
| wyjątki (`NieZnaleziono`, `WyjątekHttp`…) | `przyczyna`, `opis` |
| `PotokWalidacji` | `przekształć`, `białaLista`, `zabrońSpozaBiałejListy`, `fabrykaWyjątków`, `kodStatusuBłędu`, `opcjePrzekształcania`, `grupy` i pozostałe |
| `Parsuj*` | `kodStatusuBłędu`, `fabrykaWyjątków`, `opcjonalny`, `elementy`, `separator` |
| `ParsujPlik`, `WalidatorRozmiaruPliku`, `WalidatorTypuPliku` | `plikWymagany`, `walidatory`, `maksRozmiar`, `typPliku`, `komunikatBłędu` |
| `Kontroler`, `Wstrzykiwalny` | `ścieżka`, `wersja`, `zasięg`, `trwały` |
| `DziennikKonsolowy`, `Dziennik` | `poziomyDziennika`, `sygnaturaCzasowa`, `przedrostek`, `jakoJson`, `kolory`, `kontekst` i pozostałe |
| `utwórzAplikację` | `dziennik`, `przerwijPrzyBłędzie` |
| `włączWersjonowanie` | `rodzaj`, `domyślnaWersja`, `nagłówek`, `klucz`, `wyodrębniacz`, `przedrostek` |
| `ustawPrefiks`, `znajdź`, `rozwiąż` | `wyklucz`, `ścisły`, `każdy` |
| `importy` z modułem dynamicznym | `moduł`, `globalny`, `importy`, `kontrolery`, `dostawcy`, `eksporty` |

`Dziennik` ma metody `wypisz`, `błąd`, `ostrzeż`, `debuguj`, `szczegółowo` i `krytyczny`, a `pobierzAdapterHttp()` zwraca adapter z metodami `pobierz`, `dodaj`, `użyj`, `zamknij` itd.

## Ograniczenia

- Tylko pliki `.plts` (ESM). Importy względne muszą mieć rozszerzenie `.plts`.
- Kompilacja jest plik po pliku. Interfejsy i typy importowane z innego pliku oznaczaj przez `typ` (`importuj { typ NowaOsoba } z "./osoby.plts"`), inaczej Node zgłosi brak eksportu.
- Klasa wstrzykiwana w konstruktorze musi być zadeklarowana wcześniej niż klasa, która jej używa (w tym samym pliku). Przy cyklach użyj `@Wstrzyknij(odwołanieWprzód(() => Inna))`.
- Kompilacja nie sprawdza typów.
- `buduj` kompiluje tylko `.plts` i nie kopiuje innych plików. Projekt potrzebuje `"type": "module"` w `package.json`.
- `PotokWalidacji` wymaga dodatkowo `class-validator` i `class-transformer`.
- Aby sprawdzić typy w `tsc`, włącz `experimentalDecorators` i `emitDecoratorMetadata`.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 407 z 497 nazw publicznego API (mierzone: `@nestjs/common`, `INestApplication`, `typy @nestjs/common`, `opcje i wyniki @nestjs/common`). Składowe, klucze opcji i pola wyników liczone są po nazwie; powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `@nestjs/common` | 112 | 0 | 112 |
| `INestApplication` | 25 | 0 | 25 |
| `typy @nestjs/common` | 83 | 0 | 83 |
| `opcje i wyniki @nestjs/common` | 187 | 90 | 277 |

- to samo słowo lub skrót po polsku: `host`, `id`, `separator`
- wymaga tego protokół języka (Promise, `toJSON`): `prototype`
- metoda interfejsu lub klasy bazowej, którą implementujesz albo nadpisujesz, a Nest sam woła ją pod tą nazwą: `bindClientConnect`, `bindClientDisconnect`, `bindMessageHandlers`, `buildErrorMessage`, `closeClient`, `create`, `initCause`, `initMessage`, `initName`, `intercept`, `isValid`, `serialize`, `transformToPlain`, `validate`
- metoda chroniona: Nest sam woła ją pod tą nazwą, więc nadpisanie w podklasie musi jej użyć: `closeArrayGaps`, `colorize`, `copyDefaultValue`, `findNestedBinaryValues`, `flattenValidationErrors`, `formatContext`, `formatMessage`, `formatPid`, `formatTimestampDiff`, `getColorByLogLevel`, `getContextAndMessagesToPrint`, `getContextAndStackAndMessagesToPrint`, `getContextOptions`, `getInspectOptions`, `getJsonLogObject`, `hasValidationRules`, `isBinary`, `isEnum`, `isExpectedTypePrimitive`, `isFalse`, `isNumeric`, `isPrimitive`, `isStackFormat`, `isTrue`, `isUUID`, `limitValidationErrors`, `loadTransformer`, `loadValidator`, `mapChildrenToValidationErrors`, `prependConstraintsWithParentProp`, `printAsJson`, `printMessages`, `printStackTrace`, `stringifyJsonLogObject`, `stringifyMessage`, `stringifyReplacer`, `stripParentErrorValues`, `stripProtoKeys`, `toEmptyIfNil`, `toNestedBinaryError`, `toValidate`, `transformPrimitive`, `updateAndGetTimestampDiff`, `validatePrimitive`
- wewnętrzne pole lub metoda klasy Nest (chronione albo prywatne): `constructInjectionTokenString`, `createConfigurableModuleCls`, `createTypeProxy`, `defaultOptions`, `defaultValue`, `enumType`, `extras`, `factoryClassMethodKey`, `handleError`, `inspectOptions`, `isDetailedOutputDisabled`, `isTransformEnabled`, `localInstanceRef`, `logError`, `matchesFileType`, `originalContext`, `reflector`, `registerLocalInstanceRef`, `response`, `staticMethodKey`, `stream`, `thereAreNoFilesIn`, `transformModuleDefinition`, `validateFilesOrFile`, `validateOrThrow`, `validationOptions`, `validationPipe`, `validatorOptions`
- Metody wymagane przez Nest (`canActivate`, `transform`, `onModuleInit`) i pola dostawców (`provide`, `useClass`) zostają. Polskie klucze opcji przyjmują polskie klasy, dekoratory i metody (`PotokWalidacji`, `Kontroler`, `włączWersjonowanie`), nie ich angielskie odpowiedniki.
<!-- /po-angielsku -->
