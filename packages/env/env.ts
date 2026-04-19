import { createEnv } from '@t3-oss/env-core';
import { z } from 'zod';

const bool = z.enum(['true', 'false']).transform(value => {
    try {
        return JSON.parse(value) as boolean;
    } catch {
        return undefined;
    }
});

export const env = createEnv({
    /**
     * Client-side environment variables exposed by Expo.
     * Prefix with EXPO_PUBLIC_ to inline them at build time via Metro.
     */
    clientPrefix: 'EXPO_PUBLIC_',
    client: {
        EXPO_PUBLIC_BUILD_ENV: z.enum(['development', 'stage', 'production']),
        EXPO_PUBLIC_SENTRY_DSN: process.env.NODE_ENV === 'development' ? z.string().optional() : z.string(),
        EXPO_PUBLIC_DEV_SENTRY_DISABLED: bool.optional(),
    },
    /**
     * Destructure all variables from `process.env` to make sure they aren't tree-shaken away.
     */
    runtimeEnv: {
        EXPO_PUBLIC_BUILD_ENV: process.env.EXPO_PUBLIC_BUILD_ENV,
        EXPO_PUBLIC_SENTRY_DSN: process.env.EXPO_PUBLIC_SENTRY_DSN,
        EXPO_PUBLIC_DEV_SENTRY_DISABLED:
            process.env.NODE_ENV === 'development' ? process.env.EXPO_PUBLIC_DEV_SENTRY_DISABLED : undefined,
    },
    skipValidation: !!process.env.SKIP_ENV_VALIDATION || process.env.npm_lifecycle_event === 'lint',
});
