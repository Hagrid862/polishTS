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

Angielskie nazwy nadal działają. Opcje (`defaultValues`, `required`) i pola stanu (`errors`, `isSubmitting`) zachowują nazwy z biblioteki. Walidacja schematem: `resolver` z `@hookform/resolvers`, jak w oryginale.

Uruchomienie: `pltsn plik.pltsx` z paczki `@polishts/node`.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 212 z 212 nazw publicznego API (mierzone: `react-hook-form`, `UseFormReturn`, `UseFieldArrayReturn`, `FormState`, `typy react-hook-form`). Składowe liczone są po nazwie, a powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `react-hook-form` | 18 | 0 | 18 |
| `UseFormReturn` | 19 | 0 | 19 |
| `UseFieldArrayReturn` | 9 | 0 | 9 |
| `FormState` | 15 | 0 | 15 |
| `typy react-hook-form` | 151 | 0 | 151 |

- Właściwości `Kontroler` i `useKontroler` (`control`, `name`, `rules`) oraz reguły walidacji (`required`, `pattern`) zostają po angielsku.
<!-- /po-angielsku -->
