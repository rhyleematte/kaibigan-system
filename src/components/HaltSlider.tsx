import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import Slider from '@react-native-community/slider';

interface HaltSliderProps {
    label: string;
    emoji: string;
    value: number;
    onValueChange: (val: number) => void;
}

export const HaltSlider: React.FC<HaltSliderProps> = ({ label, emoji, value, onValueChange }) => {
    const theme = useTheme();

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text variant="titleMedium" style={{ fontWeight: 'bold' }}>
                    {emoji} {label}
                </Text>
                <Text variant="bodyMedium" style={{ color: theme.colors.primary }}>
                    {value}/10
                </Text>
            </View>
            <Slider
                style={{ width: '100%', height: 40 }}
                minimumValue={0}
                maximumValue={10}
                step={1}
                value={value}
                onValueChange={onValueChange}
                minimumTrackTintColor={theme.colors.secondary}
                maximumTrackTintColor="#000000"
                thumbTintColor={theme.colors.primary}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
        backgroundColor: '#f9f9f9',
        padding: 12,
        borderRadius: 12,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
});
