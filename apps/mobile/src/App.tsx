import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as Sentry from '@sentry/react-native';
import * as Linking from 'expo-linking';

import { ErrorBoundary } from '@workspace/errors';

import { Routes } from '~config/routes';
import { AppQueryProvider } from '~modules/api/components';
import { AppLoader, TabNavigator } from '~modules/app';
import type { AppStackParamList } from '~modules/app/types';
import { Intl } from '~modules/intl/components';
import { initSentry } from '~modules/sentry';

initSentry();

const Stack = createNativeStackNavigator<AppStackParamList>();

const linking = {
    prefixes: [Linking.createURL('/'), 'mobile://'],
};

function AppRoot() {
    return (
        <ErrorBoundary>
            <GestureHandlerRootView style={styles.root}>
                <SafeAreaProvider>
                    <Intl>
                        <AppQueryProvider>
                            <NavigationContainer linking={linking}>
                                <Stack.Navigator initialRouteName={Routes.index} screenOptions={{ headerShown: false }}>
                                    <Stack.Screen name={Routes.index} component={AppLoader} />
                                    <Stack.Screen name={Routes.tabs} component={TabNavigator} />
                                </Stack.Navigator>
                            </NavigationContainer>
                        </AppQueryProvider>
                    </Intl>
                </SafeAreaProvider>
            </GestureHandlerRootView>
        </ErrorBoundary>
    );
}

export const App = Sentry.wrap(AppRoot);

const styles = StyleSheet.create({
    root: { flex: 1 },
});
