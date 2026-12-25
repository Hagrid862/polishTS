import ts from 'typescript';
// The official Polish localization that ships with TypeScript. Imported, not read
// from disk, so that bundlers (the VS Code extension) carry it along.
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
