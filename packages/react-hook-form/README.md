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

Walidacja schematem: `walidator` (`resolver`) z `@hookform/resolvers`, jak w oryginale. W `FormularzWysyłany` atrybuty HTML (`action`, `method`, `className`) zostają.

Uruchomienie: `pltsn plik.pltsx` z paczki `@polishts/node`.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 328 z 613 nazw publicznego API (mierzone: `react-hook-form`, `UseFormReturn`, `UseFieldArrayReturn`, `FormState`, `typy react-hook-form`, `opcje i wyniki react-hook-form`). Składowe, klucze opcji i pola wyników liczone są po nazwie; powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `react-hook-form` | 18 | 0 | 18 |
| `UseFormReturn` | 19 | 0 | 19 |
| `UseFieldArrayReturn` | 9 | 0 | 9 |
| `FormState` | 15 | 0 | 15 |
| `typy react-hook-form` | 151 | 0 | 151 |
| `opcje i wyniki react-hook-form` | 116 | 285 | 401 |

- atrybuty standardu HTML, ARIA i RDFa, które `FormularzWysyłany` przekazuje dosłownie do `<form>`: `about`, `acceptCharset`, `accessKey`, `action`, `aria-activedescendant`, `aria-atomic`, `aria-autocomplete`, `aria-braillelabel`, `aria-brailleroledescription`, `aria-busy`, `aria-checked`, `aria-colcount`, `aria-colindex`, `aria-colindextext`, `aria-colspan`, `aria-controls`, `aria-current`, `aria-describedby`, `aria-description`, `aria-details`, `aria-disabled`, `aria-dropeffect`, `aria-errormessage`, `aria-expanded`, `aria-flowto`, `aria-grabbed`, `aria-haspopup`, `aria-hidden`, `aria-invalid`, `aria-keyshortcuts`, `aria-label`, `aria-labelledby`, `aria-level`, `aria-live`, `aria-modal`, `aria-multiline`, `aria-multiselectable`, `aria-orientation`, `aria-owns`, `aria-placeholder`, `aria-posinset`, `aria-pressed`, `aria-readonly`, `aria-relevant`, `aria-required`, `aria-roledescription`, `aria-rowcount`, `aria-rowindex`, `aria-rowindextext`, `aria-rowspan`, `aria-selected`, `aria-setsize`, `aria-sort`, `aria-valuemax`, `aria-valuemin`, `aria-valuenow`, `aria-valuetext`, `autoCapitalize`, `autoComplete`, `autoCorrect`, `autoFocus`, `autoSave`, `className`, `color`, `content`, `contentEditable`, `contextMenu`, `datatype`, `dir`, `draggable`, `encType`, `enterKeyHint`, `exportparts`, `hidden`, `id`, `inert`, `inlist`, `inputMode`, `is`, `itemID`, `itemProp`, `itemRef`, `itemScope`, `itemType`, `lang`, `method`, `noValidate`, `nonce`, `part`, `popover`, `popoverTarget`, `popoverTargetAction`, `prefix`, `property`, `radioGroup`, `rel`, `resource`, `results`, `rev`, `role`, `security`, `slot`, `spellCheck`, `style`, `tabIndex`, `target`, `title`, `translate`, `typeof`, `unselectable`, `vocab`
- tych właściwości szuka sam React (zdarzenia DOM i właściwości elementów): `children`, `dangerouslySetInnerHTML`, `defaultChecked`, `key`, `onAbort`, `onAbortCapture`, `onAnimationEnd`, `onAnimationEndCapture`, `onAnimationIteration`, `onAnimationIterationCapture`, `onAnimationStart`, `onAnimationStartCapture`, `onAuxClick`, `onAuxClickCapture`, `onBeforeInput`, `onBeforeInputCapture`, `onBeforeToggle`, `onBlurCapture`, `onCanPlay`, `onCanPlayCapture`, `onCanPlayThrough`, `onCanPlayThroughCapture`, `onChangeCapture`, `onClick`, `onClickCapture`, `onCompositionEnd`, `onCompositionEndCapture`, `onCompositionStart`, `onCompositionStartCapture`, `onCompositionUpdate`, `onCompositionUpdateCapture`, `onContextMenu`, `onContextMenuCapture`, `onCopy`, `onCopyCapture`, `onCut`, `onCutCapture`, `onDoubleClick`, `onDoubleClickCapture`, `onDrag`, `onDragCapture`, `onDragEnd`, `onDragEndCapture`, `onDragEnter`, `onDragEnterCapture`, `onDragExit`, `onDragExitCapture`, `onDragLeave`, `onDragLeaveCapture`, `onDragOver`, `onDragOverCapture`, `onDragStart`, `onDragStartCapture`, `onDrop`, `onDropCapture`, `onDurationChange`, `onDurationChangeCapture`, `onEmptied`, `onEmptiedCapture`, `onEncrypted`, `onEncryptedCapture`, `onEnded`, `onEndedCapture`, `onErrorCapture`, `onFocus`, `onFocusCapture`, `onGotPointerCapture`, `onGotPointerCaptureCapture`, `onInput`, `onInputCapture`, `onInvalid`, `onInvalidCapture`, `onKeyDown`, `onKeyDownCapture`, `onKeyPress`, `onKeyPressCapture`, `onKeyUp`, `onKeyUpCapture`, `onLoad`, `onLoadCapture`, `onLoadStart`, `onLoadStartCapture`, `onLoadedData`, `onLoadedDataCapture`, `onLoadedMetadata`, `onLoadedMetadataCapture`, `onLostPointerCapture`, `onLostPointerCaptureCapture`, `onMouseDown`, `onMouseDownCapture`, `onMouseEnter`, `onMouseLeave`, `onMouseMove`, `onMouseMoveCapture`, `onMouseOut`, `onMouseOutCapture`, `onMouseOver`, `onMouseOverCapture`, `onMouseUp`, `onMouseUpCapture`, `onPaste`, `onPasteCapture`, `onPause`, `onPauseCapture`, `onPlay`, `onPlayCapture`, `onPlaying`, `onPlayingCapture`, `onPointerCancel`, `onPointerCancelCapture`, `onPointerDown`, `onPointerDownCapture`, `onPointerEnter`, `onPointerLeave`, `onPointerMove`, `onPointerMoveCapture`, `onPointerOut`, `onPointerOutCapture`, `onPointerOver`, `onPointerOverCapture`, `onPointerUp`, `onPointerUpCapture`, `onProgress`, `onProgressCapture`, `onRateChange`, `onRateChangeCapture`, `onReset`, `onResetCapture`, `onScroll`, `onScrollCapture`, `onScrollEnd`, `onScrollEndCapture`, `onSeeked`, `onSeekedCapture`, `onSeeking`, `onSeekingCapture`, `onSelect`, `onSelectCapture`, `onStalled`, `onStalledCapture`, `onSubmitCapture`, `onSuspend`, `onSuspendCapture`, `onTimeUpdate`, `onTimeUpdateCapture`, `onToggle`, `onTouchCancel`, `onTouchCancelCapture`, `onTouchEnd`, `onTouchEndCapture`, `onTouchMove`, `onTouchMoveCapture`, `onTouchStart`, `onTouchStartCapture`, `onTransitionCancel`, `onTransitionCancelCapture`, `onTransitionEnd`, `onTransitionEndCapture`, `onTransitionRun`, `onTransitionRunCapture`, `onTransitionStart`, `onTransitionStartCapture`, `onVolumeChange`, `onVolumeChangeCapture`, `onWaiting`, `onWaitingCapture`, `onWheel`, `onWheelCapture`, `props`, `ref`, `suppressContentEditableWarning`, `suppressHydrationWarning`
- react-hook-form sam szuka tych ścieżek w nazwach pól i błędów (`root.*`, `form.*`): `form`, `root`
- Atrybuty HTML `FormularzWysyłany`, wynik `register` i `field` (rozkładane na `<input>`, więc `ref` zostaje) oraz pola `errors` czytane pod angielską nazwą zostają po angielsku; `błędy` mają też `komunikat` i `rodzaj`.
<!-- /po-angielsku -->
