import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface SoberRingProps {
    days: number;
}

export const SoberRing: React.FC<SoberRingProps> = ({ days }) => {
    const theme = useTheme();

    return (
        <View style={[styles.container, { borderColor: theme.colors.primary }]}>
            <View style={styles.innerContainer}>
                <MaterialCommunityIcons name="shield-check" size={40} color={theme.colors.secondary} />
                <Text variant="displaySmall" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>
                    {days}
                </Text>
                <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
                    Days Sober
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: 200,
        height: 200,
        borderRadius: 100,
        borderWidth: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
        backgroundColor: '#fff',
        elevation: 5,
    },
    innerContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
});
