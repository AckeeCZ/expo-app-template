import type { NavigatorScreenParams } from '@react-navigation/native';

import { Routes } from '~config/routes';

// Child stacks — screen names are local strings inside each navigator.
// Replace Record<string, undefined> with specific screen definitions as the project grows.
export type HomeStackParamList = Record<string, undefined>;
export type MenuStackParamList = Record<string, undefined>;

export type TabParamList = {
    [Routes.tabRoutes.home]: NavigatorScreenParams<HomeStackParamList> | undefined;
    [Routes.tabRoutes.menu]: NavigatorScreenParams<MenuStackParamList> | undefined;
};

export type AppStackParamList = {
    [Routes.index]: undefined;
    [Routes.tabs]: NavigatorScreenParams<TabParamList>;
};

// Merges into ReactNavigation's global RootParamList so useNavigation() is
// fully typed everywhere without passing generic arguments at call sites.
declare global {
    namespace ReactNavigation {
        interface RootParamList extends AppStackParamList {}
    }
}
