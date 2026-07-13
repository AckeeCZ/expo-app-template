// @ts-check
/** @typedef {import('lokse').LokseConfig} LokseConfig */

/**
 *
 * @param partialConfig {Partial<LokseConfig>}
 * @returns {LokseConfig}
 */
exports.createLokseConfig = partialConfig => {
    return {
        sheetId: '__TODO__',
        dir: 'translations',
        column: 'key_mobile',
        splitTranslations: true,
        ...partialConfig,
    };
};
