import * as Sentry from '@sentry/react-native';

import { env } from '@workspace/env';

export function initSentry() {
    const isDisabledInDev = __DEV__ && env.EXPO_PUBLIC_DEV_SENTRY_DISABLED === true;

    if (isDisabledInDev || !env.EXPO_PUBLIC_SENTRY_DSN) {
        return;
    }

    Sentry.init({
        dsn: env.EXPO_PUBLIC_SENTRY_DSN,
        debug: __DEV__,
        environment: env.EXPO_PUBLIC_BUILD_ENV,
        tracesSampleRate: 0.5,
        attachStacktrace: true,
    });
}
