import { View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import type { MenuStackParamList } from '~modules/app/types';

// TODO: replace with the real menu screen
function MenuPlaceholder() {
    return <View />;
}

const Stack = createNativeStackNavigator<MenuStackParamList>();

export function MenuNavigator() {
    return (
        <Stack.Navigator>
            <Stack.Screen name='menu-index' component={MenuPlaceholder} />
        </Stack.Navigator>
    );
}
