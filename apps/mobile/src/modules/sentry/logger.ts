import { env } from '@workspace/env';
import { createLogger } from '@workspace/logger';

export const logger = createLogger('app', {
    outputToConsole: __DEV__ || env.EXPO_PUBLIC_BUILD_ENV !== 'production',
});
