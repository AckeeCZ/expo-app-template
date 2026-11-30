#!/usr/bin/env node

/**
 * Resets the project to a blank state.
 *
 * Moves (or deletes) the existing /src and /scripts directories, then creates
 * a minimal /src scaffold with App.tsx and an empty HomeScreen — ready for
 * React Navigation v7.
 *
 * Run once when starting a new project from this template, then delete this
 * script and remove the `reset-project` entry from package.json.
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const root = process.cwd();
const oldDirs = ['src', 'scripts'];
const exampleDir = 'example';
const exampleDirPath = path.join(root, exampleDir);

const appContent = `import * as Sentry from '@sentry/react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { ErrorBoundary } from '@workspace/errors';
import { AppQueryProvider } from '~modules/api/components';
import { Intl } from '~modules/intl/components';
import { initSentry } from '~modules/sentry';

import { HomeScreen } from '~screens/HomeScreen';

initSentry();

const Stack = createNativeStackNavigator();

function AppRoot() {
    return (
        <ErrorBoundary>
            <GestureHandlerRootView style={{ flex: 1 }}>
                <SafeAreaProvider>
                    <Intl>
                        <AppQueryProvider dehydratedState={undefined}>
                            <NavigationContainer>
                                <Stack.Navigator screenOptions={{ headerShown: false }}>
                                    <Stack.Screen name='Home' component={HomeScreen} />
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
`;

const homeScreenContent = `import { StyleSheet, Text, View } from 'react-native';

export function HomeScreen() {
    return (
        <View style={styles.container}>
            <Text>Edit src/screens/HomeScreen.tsx to start building.</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
`;

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

const moveDirectories = async userInput => {
    try {
        if (userInput === 'y') {
            await fs.promises.mkdir(exampleDirPath, { recursive: true });
            console.log(`📁 /${exampleDir} directory created.`);
        }

        for (const dir of oldDirs) {
            const oldDirPath = path.join(root, dir);
            if (fs.existsSync(oldDirPath)) {
                if (userInput === 'y') {
                    const newDirPath = path.join(root, exampleDir, dir);
                    await fs.promises.rename(oldDirPath, newDirPath);
                    console.log(`➡️  /${dir} moved to /${exampleDir}/${dir}.`);
                } else {
                    await fs.promises.rm(oldDirPath, { recursive: true, force: true });
                    console.log(`❌ /${dir} deleted.`);
                }
            } else {
                console.log(`➡️  /${dir} does not exist, skipping.`);
            }
        }

        const screensDir = path.join(root, 'src', 'screens');
        await fs.promises.mkdir(screensDir, { recursive: true });
        console.log('\n📁 New /src directory created.');

        await fs.promises.writeFile(path.join(root, 'src', 'App.tsx'), appContent);
        console.log('📄 src/App.tsx created.');

        await fs.promises.writeFile(path.join(screensDir, 'HomeScreen.tsx'), homeScreenContent);
        console.log('📄 src/screens/HomeScreen.tsx created.');

        console.log('\n✅ Project reset complete. Next steps:');
        console.log('1. Run `pnpm ios` or `pnpm android` to start the app.');
        console.log('2. Edit src/screens/HomeScreen.tsx for your first screen.');
        console.log('3. Add routes to src/config/routes.ts and expand the navigator in src/App.tsx.');
        if (userInput === 'y') {
            console.log(`4. Delete /${exampleDir} when you're done referencing it.`);
        }
    } catch (error) {
        console.error(`❌ Error during script execution: ${error.message}`);
    }
};

rl.question('Do you want to move existing files to /example instead of deleting them? (Y/n): ', answer => {
    const userInput = answer.trim().toLowerCase() || 'y';
    if (userInput === 'y' || userInput === 'n') {
        moveDirectories(userInput).finally(() => rl.close());
    } else {
        console.log("❌ Invalid input. Please enter 'Y' or 'N'.");
        rl.close();
    }
});
