import type { ComponentProps } from 'react';
import { ErrorBoundary as SentryErrorBoundary } from '@sentry/react-native';

export interface ErrorBoundaryProps extends Partial<ComponentProps<typeof SentryErrorBoundary>> {}

export const ErrorBoundary = ({ children, ...props }: ErrorBoundaryProps) => (
    <SentryErrorBoundary {...props}>{children}</SentryErrorBoundary>
);
