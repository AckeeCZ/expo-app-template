import { useMemo } from 'react';
import { useLocales } from 'expo-localization';

import { defaultLocale, locales, type Locale, type Locales } from '@workspace/localization';

/**
 * Reads the device's preferred locales and resolves to a supported app locale.
 * Falls back to `defaultLocale` when no device locale matches the supported set.
 * Automatically re-renders when the user changes the OS language setting.
 */
export function useLocale() {
    const deviceLocales = useLocales();

    return useMemo(() => {
        const supportedLocales = Object.values(locales);

        // Prefer an exact languageTag match (e.g. device 'en-US' → supported 'en-US')
        const exactMatch = deviceLocales.find(dl => supportedLocales.includes(dl.languageTag as Locale));

        // Fallback: match on languageCode only (e.g. device 'en-GB' → supported 'en-US')
        const langMatch = supportedLocales.find(l =>
            deviceLocales.some(dl => l.startsWith(`${dl.languageCode}-`)),
        );

        const resolvedLocale = (exactMatch?.languageTag ?? langMatch ?? defaultLocale) as Locale;
        const [lang, region] = resolvedLocale.split('-');

        return {
            lang,
            region,
        } as const as Readonly<{
            lang: Locales[0];
            region: Locales[1];
        }>;
    }, [deviceLocales]);
}
