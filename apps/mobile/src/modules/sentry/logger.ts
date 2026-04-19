import { createLogger } from '@workspace/logger';

import { env } from '@workspace/env';

export const logger = createLogger('app', {
    outputToConsole: __DEV__ || env.EXPO_PUBLIC_BUILD_ENV !== 'production',
});
