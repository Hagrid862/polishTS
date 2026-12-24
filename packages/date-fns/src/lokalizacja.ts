/** Makes Polish the default language of date-fns. */
import { getDefaultOptions, setDefaultOptions } from 'date-fns';
import { pl } from 'date-fns/locale/pl';

/**
 * Sets the Polish locale globally (also for direct `date-fns` imports): Polish month names,
 * weeks starting on Monday. Other default options are kept.
 */
export function ustawPolskąLokalizację(): void {
  setDefaultOptions({ ...getDefaultOptions(), locale: pl });
}
