import { Pressable, StyleSheet, Text, View } from 'react-native';

export interface ErrorFallbackProps {
    error: unknown;
    resetError: () => void;
}

export const ErrorFallback = ({ resetError }: ErrorFallbackProps) => (
    <View style={styles.container}>
        <Text style={styles.title}>Something went wrong</Text>
        <Text style={styles.message}>An unexpected error occurred. Please try again.</Text>
        <Pressable accessibilityRole='button' onPress={resetError} style={styles.button}>
            <Text style={styles.buttonText}>Try again</Text>
        </Pressable>
    </View>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 32,
        gap: 12,
    },
    title: {
        fontSize: 20,
        fontWeight: '600',
        textAlign: 'center',
    },
    message: {
        fontSize: 16,
        textAlign: 'center',
        opacity: 0.7,
    },
    button: {
        marginTop: 12,
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 8,
        backgroundColor: '#1f6feb',
    },
    buttonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '600',
    },
});
