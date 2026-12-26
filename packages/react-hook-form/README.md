# @polishts/react-hook-form

[React Hook Form](https://react-hook-form.com) z polskimi nazwami. Hooki zwracają te same obiekty co biblioteka, z dodanymi polskimi nazwami; typy pól i wartości zostają.

```bash
npm install @polishts/react-hook-form react-hook-form react
```

```tsx
importuj { useFormularz } z "@polishts/react-hook-form";

eksportuj funkcja Logowanie() {
  stała { zarejestruj, obsłużWysłanie, stanFormularza } = useFormularz<{ email: ciąg }>();
  zwróć (
    <form onSubmit={obsłużWysłanie((dane) => console.log(dane.email))}>
      <input {...zarejestruj("email", { required: "Podaj adres" })} />
      {stanFormularza.errors.email?.message}
    </form>
  );
}
```

| PolishTS | react-hook-form |
|---|---|
| `useFormularz` | `useForm` |
| `useKontekstFormularza`, `DostawcaFormularza` | `useFormContext`, `FormProvider` |
| `useTablicaPól` | `useFieldArray` |
| `useKontroler`, `Kontroler` | `useController`, `Controller` |
| `useObserwowanie`, `useStanFormularza` | `useWatch`, `useFormState` |
| `FormularzWysyłany` | `Form` |
| `Obserwator`, `StanFormularzaKomponent`, `KomunikatBłędu` | `Watch`, `FormState`, `ErrorMessage` |
| `utwórzKontrolkęFormularza` | `createFormControl` |

Metody formularza:

| PolishTS | react-hook-form |
|---|---|
| `zarejestruj`, `wyrejestruj`, `obsłużWysłanie` | `register`, `unregister`, `handleSubmit` |
| `obserwuj`, `pobierzWartości`, `pobierzStanPola` | `watch`, `getValues`, `getFieldState` |
| `ustawWartość`, `ustawBłąd`, `wyczyśćBłędy`, `ustawFokus` | `setValue`, `setError`, `clearErrors`, `setFocus` |
| `zresetuj`, `zresetujPole`, `zwaliduj` | `reset`, `resetField`, `trigger` |
| `kontrolka`, `stanFormularza` | `control`, `formState` |

Tablica pól:

| PolishTS | useFieldArray |
|---|---|
| `pola` | `fields` |
| `dopisz`, `dopiszNaPoczątku`, `dodajNaPozycji` | `append`, `prepend`, `insert` |
| `skasuj`, `popraw`, `zastąp` | `remove`, `update`, `replace` |
| `przenieś`, `zamień` | `move`, `swap` |

## Opcje i wyniki po polsku

Opcje można pisać po polsku; angielskie klucze nadal działają, także pomieszane z polskimi.

```tsx
stała formularz = useFormularz<Dane>({ wartościDomyślne: { imię: "" }, tryb: "onBlur" });

<input {...formularz.zarejestruj("imię", {
  wymagane: "Podaj imię",
  minimalnaDługość: { wartość: 2, komunikat: "Za krótkie" },
})} />
{formularz.stanFormularza.błędy.imię?.komunikat}

<Kontroler kontrolka={formularz.kontrolka} nazwa="imię" renderuj={({ pole, stanPola }) => <input {...pole} />} />
```

| Gdzie | Przykładowe klucze |
|---|---|
| `useFormularz`, `utwórzKontrolkęFormularza` | `wartościDomyślne`, `tryb`, `walidator`, `waliduj`, `opcjeResetu`, `kontrolkaFormularza` |
| `zarejestruj`, `reguły` | `wymagane`, `minimum`, `maksimum`, `minimalnaDługość`, `maksymalnaDługość`, `wzorzec`, `waliduj`, `wartośćJakoLiczba`, `zależności` |
| `zresetuj`, `zresetujPole`, `wyrejestruj` | `zachowajZmiany`, `zachowajBłędy`, `zachowajDotknięte`, `wartośćDomyślna` |
| `ustawWartość`, `zwaliduj`, `ustawFokus`, `dopisz` | `zWalidacją`, `oznaczJakoZmienione`, `oznaczJakoDotknięte`, `ustawiajFokus`, `zaznaczTekst` |
| `ustawBłąd`, `błędy` | `komunikat`, `rodzaj`, `rodzaje` |
| `useKontroler`, `Kontroler` | `pole` (`wartość`, `przyZmianie`), `stanPola` (`błąd`, `czyNiepoprawny`), `stanFormularza` |
| `useObserwowanie`, `useStanFormularza`, `Obserwator`, `KomunikatBłędu` | `kontrolka`, `nazwa`, `wartośćDomyślna`, `oblicz`, `renderuj`, `jako` |
| `subskrybuj`, `obserwuj` | `funkcjaZwrotna`, `stanFormularza`, `wartości`, `anulujSubskrypcję` |
| `FormularzWysyłany` | `przyWysłaniu`, `przyBłędzie`, `poSukcesie`, `nagłówki`, `sprawdźStatus`, `renderuj` |

Walidacja schematem: `walidator` (`resolver`) z `@hookform/resolvers`, jak w oryginale. `FormularzWysyłany` przyjmuje też polskie atrybuty i zdarzenia `<form>` (`akcja`, `metoda`, `klasa`, `przyKliknięciu`).

Uruchomienie: `pltsn plik.pltsx` z paczki `@polishts/node`.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 544 z 616 nazw publicznego API (mierzone: `react-hook-form`, `UseFormReturn`, `UseFieldArrayReturn`, `FormState`, `typy react-hook-form`, `opcje i wyniki react-hook-form`). Składowe, klucze opcji i pola wyników liczone są po nazwie; powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `react-hook-form` | 18 | 0 | 18 |
| `UseFormReturn` | 19 | 0 | 19 |
| `UseFieldArrayReturn` | 9 | 0 | 9 |
| `FormState` | 15 | 0 | 15 |
| `typy react-hook-form` | 151 | 0 | 151 |
| `opcje i wyniki react-hook-form` | 332 | 72 | 404 |

- to samo słowo lub skrót po polsku: `id`, `nonce`
- atrybuty standardów ARIA, RDFa i mikrodanych, które `FormularzWysyłany` przekazuje dosłownie do `<form>`: `about`, `aria-activedescendant`, `aria-atomic`, `aria-autocomplete`, `aria-braillelabel`, `aria-brailleroledescription`, `aria-busy`, `aria-checked`, `aria-colcount`, `aria-colindex`, `aria-colindextext`, `aria-colspan`, `aria-controls`, `aria-current`, `aria-describedby`, `aria-description`, `aria-details`, `aria-disabled`, `aria-dropeffect`, `aria-errormessage`, `aria-expanded`, `aria-flowto`, `aria-grabbed`, `aria-haspopup`, `aria-hidden`, `aria-invalid`, `aria-keyshortcuts`, `aria-label`, `aria-labelledby`, `aria-level`, `aria-live`, `aria-modal`, `aria-multiline`, `aria-multiselectable`, `aria-orientation`, `aria-owns`, `aria-placeholder`, `aria-posinset`, `aria-pressed`, `aria-readonly`, `aria-relevant`, `aria-required`, `aria-roledescription`, `aria-rowcount`, `aria-rowindex`, `aria-rowindextext`, `aria-rowspan`, `aria-selected`, `aria-setsize`, `aria-sort`, `aria-valuemax`, `aria-valuemin`, `aria-valuenow`, `aria-valuetext`, `datatype`, `inlist`, `itemID`, `itemProp`, `itemRef`, `itemScope`, `itemType`, `property`, `resource`, `typeof`, `vocab`
- pole elementu Reacta, które tworzy i czyta sam React: `props`
- react-hook-form sam szuka tej ścieżki w nazwach pól i błędów (`root.*`): `root`
- pola typów `File` i `FileList` przepisanych w react-hook-form; to obiekty przeglądarki, więc polskie nazwy dają im globalne typy `@polishts/wbudowane`: `item`, `lastModified`, `length`
- Wynik `zarejestruj` rozkłada się na `<input>`, więc jego klucze (`onChange`, `name`, `ref`) zostają angielskie. `pole` kontrolera i `błędy` mają polskie nazwy obok angielskich, ale `ref` zostaje: tej nazwy szuka React.
<!-- /po-angielsku -->
