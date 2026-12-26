import ts from 'typescript';
// Oficjalne polskie tłumaczenie dostarczane z TypeScriptem. Importujemy je, zamiast
// czytać z dysku, żeby bundler (rozszerzenie VS Code) zabrał je ze sobą.
import polish from 'typescript/lib/pl/diagnosticMessages.generated.json' with { type: 'json' };

type Localizer = { setLocalizedDiagnosticMessages(messages: Record<string, string> | undefined): void };

/**
 * Język komunikatów TypeScript: `pl` (domyślnie), `en` albo inny kod z instalacji TypeScript.
 * Ustawienie jest globalne dla całego modułu `typescript` w procesie - tak działa kompilator.
 */
export function ustawJęzykDiagnostyki(locale = 'pl'): void {
  const code = locale.toLowerCase();
  const compiler = ts as unknown as Localizer;
  if (code === 'pl' || code === 'pl-pl') compiler.setLocalizedDiagnosticMessages(polish);
  else {
    compiler.setLocalizedDiagnosticMessages(undefined);
    if (code !== 'en' && !code.startsWith('en-')) ts.validateLocaleAndSetLanguage(code, ts.sys);
  }
}
