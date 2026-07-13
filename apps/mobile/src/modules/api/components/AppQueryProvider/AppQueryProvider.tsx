import { useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

export interface AppQueryProviderProps {
    children: ReactNode;
}

export function AppQueryProvider({ children }: AppQueryProviderProps) {
    const [queryClient] = useState(() => new QueryClient({}));

    return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
