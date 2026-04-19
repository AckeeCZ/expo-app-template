import { View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import type { HomeStackParamList } from '~modules/app/types';

// TODO: replace with the real home screen
function HomePlaceholder() {
    return <View />;
}

const Stack = createNativeStackNavigator<HomeStackParamList>();

export function HomeNavigator() {
    return (
        <Stack.Navigator>
            <Stack.Screen name='home-index' component={HomePlaceholder} />
        </Stack.Navigator>
    );
}
