import React from 'react';
import { StyleSheet } from 'react-native';
import { Button, Text, useTheme } from 'react-native-paper';

interface CustomButtonProps {
    mode?: 'text' | 'outlined' | 'contained';
    onPress: () => void;
    children: React.ReactNode;
    icon?: string;
    color?: string;
    style?: any;
}

export const CustomButton: React.FC<CustomButtonProps> = ({ mode = 'contained', onPress, children, icon, color, style }) => {
    const theme = useTheme();

    return (
        <Button
            mode={mode}
            onPress={onPress}
            contentStyle={styles.content}
            style={[styles.button, style]}
            labelStyle={styles.label}
            icon={icon}
            buttonColor={color || (mode === 'contained' ? theme.colors.primary : undefined)}
            textColor={mode === 'contained' ? theme.colors.onPrimary : theme.colors.primary}
        >
            {children}
        </Button>
    );
};

const styles = StyleSheet.create({
    button: {
        marginVertical: 8,
        borderRadius: 12,
        elevation: 4, // Shadow for "big button" feel
    },
    content: {
        height: 56, // Tall tap target for accessibility
    },
    label: {
        fontSize: 18,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
});
