import type { RouteProp } from '@react-navigation/native';
import { useRoute } from '@react-navigation/native';

/**
 * Project wrapper around useRoute. Always import from here — never call
 * useRoute directly — so the access pattern stays consistent across screens.
 *
 * Usage:
 *   const params = useLocalSearchParams<RouteProp<AuthStackParamList, typeof Routes.authRoutes.signIn>>();
 */
export function useLocalSearchParams<T extends RouteProp<Record<string, object | undefined>>>(): T['params'] {
    const route = useRoute<T>();

    return route.params as T['params'];
}
