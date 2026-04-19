import { useEffect } from 'react';
import { StackActions, useNavigation } from '@react-navigation/native';

import { Routes } from '~config/routes';

/**
 * Redirect-only initial screen. It never remains in the back stack because
 * StackActions.replace removes this screen from history before the next one
 * is pushed.
 *
 * In a real project, wait for your persistence layer (e.g. MMKV) to rehydrate
 * before dispatching, then pick the target based on app state:
 *   - onboarding not finished → navigate to onboarding
 *   - onboarding finished     → navigate to tabs
 */
export function AppLoader() {
    const navigation = useNavigation();

    useEffect(() => {
        navigation.dispatch(StackActions.replace(Routes.tabs));
    }, [navigation]);

    return null;
}
