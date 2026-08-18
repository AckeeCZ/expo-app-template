import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { Routes } from '~config/routes';
import type { TabParamList } from '~modules/app/types';

import { HomeNavigator } from '../HomeNavigator';
import { MenuNavigator } from '../MenuNavigator';

const Tab = createBottomTabNavigator<TabParamList>();

export function TabNavigator() {
    return (
        <Tab.Navigator>
            <Tab.Screen name={Routes.tabRoutes.home} component={HomeNavigator} options={{ title: 'Home' }} />
            <Tab.Screen name={Routes.tabRoutes.menu} component={MenuNavigator} options={{ title: 'Menu' }} />
        </Tab.Navigator>
    );
}
