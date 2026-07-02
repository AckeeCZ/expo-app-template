// @ts-check
// @ts-expect-error Not typed
import expoConfig from 'eslint-config-expo/flat.js';
// @ts-expect-error Not typed
import testingLibrary from 'eslint-plugin-testing-library';
// @ts-expect-error Not typed
import unusedImports from 'eslint-plugin-unused-imports';
import tseslint from 'typescript-eslint';

import { baseConfig } from './base.js';

// expoConfig already registers these plugins — skip baseConfig blocks that redefine them
const expoPlugins = new Set(['@typescript-eslint', 'react', 'react-hooks', 'import', 'expo']);
const baseConfigWithoutExpoPlugins = baseConfig.filter(c => {
    if (!c.plugins) return true;

    return !Object.keys(c.plugins).some(p => expoPlugins.has(p));
});

// Flat config version of ESLint v9
export const reactNativeConfig = tseslint.config(
    ...baseConfigWithoutExpoPlugins,
    // Expo/React Native rules on top
    ...expoConfig,
    {
        // React Native overrides and additional plugins
        files: ['**/*.{mjs,cjs,js,jsx,ts,tsx}'],
        plugins: {
            'unused-imports': unusedImports,
        },
        rules: {
            'import/no-named-as-default': 'off',
            'import/no-named-as-default-member': 'off',
            'import/no-anonymous-default-export': 'off',

            // Disable core rule in favour of unused-imports plugin
            'no-unused-vars': 'off',

            'unused-imports/no-unused-imports': 'error',
            'unused-imports/no-unused-vars': [
                'warn',
                {
                    vars: 'all',
                    varsIgnorePattern: '^_',
                    args: 'after-used',
                    argsIgnorePattern: '^_',
                },
            ],
        },
    },
    {
        // Testing Library rules scoped to test files only
        files: ['**/*.{spec,test}.{js,jsx,ts,tsx}', '**/__tests__/**/*.{js,jsx,ts,tsx}'],
        plugins: {
            'testing-library': testingLibrary,
        },
        rules: {
            ...testingLibrary.configs['flat/react'].rules,
        },
    },
);
