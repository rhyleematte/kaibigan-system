import { MD3LightTheme as DefaultTheme } from 'react-native-paper';

export const theme = {
    ...DefaultTheme,
    colors: {
        ...DefaultTheme.colors,
        primary: '#0052CC', // Trustworthy Blue
        onPrimary: '#FFFFFF',
        secondary: '#FF8C00', // Safety Orange
        onSecondary: '#FFFFFF',
        background: '#FFFFFF', // Clean White
        surface: '#F5F5F5',
        error: '#B00020',
        onSurface: '#000000',
    },
    roundness: 12, // More friendly roundness
};
