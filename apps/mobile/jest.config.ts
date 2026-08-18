const { pathsToModuleNameMapper } = require('ts-jest');
const { compilerOptions } = require('./tsconfig.json');

/** @type {import("ts-jest").Config} **/
module.exports = {
    verbose: true,
    preset: 'jest-expo',
    setupFiles: [require.resolve('react-native-gesture-handler/jestSetup')],
    testMatch: ['**/__tests__/**/*.test.(tsx|ts)'],
    moduleNameMapper: {
        ...pathsToModuleNameMapper(compilerOptions.paths, { prefix: '<rootDir>/' }),
    },
    transform: {
        '^.+\\.(ts|tsx)$': 'ts-jest',
        // Strip Flow/JSX from React Native internals. Scoped to Jest so Metro's own
        // transform (which applies babel-preset-expo itself) is left untouched.
        '^.+\\.(js|jsx|mjs)$': ['babel-jest', { presets: ['babel-preset-expo'], configFile: false, babelrc: false }],
    },
    transformIgnorePatterns: [
        '/node_modules/(?!(.pnpm|react-native|@react-native|@react-native-community|expo|@expo|@expo-google-fonts|react-navigation|@react-navigation|@sentry/react-native|native-base|@t3-oss|moti|@shopify))',
        '/node_modules/react-native-reanimated/plugin/',
    ],
    testEnvironmentOptions: {
        customExportConditions: [''],
    },
    // Coverage configuration
    coverageDirectory: 'coverage',
    coverageReporters: ['text', 'cobertura', 'html'],
    collectCoverageFrom: [
        'src/**/*.{ts,tsx}',
        '!src/**/__tests__/**',
        '!src/**/*.test.{ts,tsx}',
        '!src/**/*.d.ts',
        '!src/modules/test/**',
        '!src/assets/**',
    ],
    coveragePathIgnorePatterns: [
        '/node_modules/',
        '/__tests__/',
        '/src/modules/test/',
        '/src/assets/',
    ],
    // JUnit reporter for GitLab CI
    reporters: [
        'default',
        [
            'jest-junit',
            {
                outputDirectory: 'test-results',
                outputName: 'junit.xml',
                ancestorSeparator: ' › ',
                uniqueOutputName: 'false',
                suiteNameTemplate: '{filepath}',
                classNameTemplate: '{classname}',
                titleTemplate: '{title}',
            },
        ],
    ],
};
