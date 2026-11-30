import type { ComponentProps } from 'react';
import { ErrorBoundary as SentryErrorBoundary } from '@sentry/react-native';

import { ErrorFallback } from './ErrorFallback';

type SentryErrorBoundaryProps = ComponentProps<typeof SentryErrorBoundary>;

export interface ErrorBoundaryProps extends Partial<SentryErrorBoundaryProps> {}

const defaultFallback: SentryErrorBoundaryProps['fallback'] = ({ error, resetError }) => (
    <ErrorFallback error={error} resetError={resetError} />
);

export const ErrorBoundary = ({ children, fallback = defaultFallback, ...props }: ErrorBoundaryProps) => (
    <SentryErrorBoundary fallback={fallback} {...props}>
        {children}
    </SentryErrorBoundary>
);
