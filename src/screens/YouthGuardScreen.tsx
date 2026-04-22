import React from 'react';
import { ScrollView, StyleSheet, View, Image } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { CustomButton } from '../components/CustomButton';

export const YouthGuardScreen = ({ navigation }: any) => {
    const theme = useTheme();

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <ScrollView contentContainerStyle={styles.scrollContent}>

                <View style={styles.header}>
                    <MaterialCommunityIcons name="school" size={60} color={theme.colors.secondary} />
                    <Text variant="headlineMedium" style={{ fontWeight: 'bold', color: theme.colors.primary, marginTop: 10 }}>
                        Student Safe Zone
                    </Text>
                    <Text variant="bodyLarge" style={{ textAlign: 'center', marginTop: 8, color: theme.colors.onSurface }}>
                        A safe space for questions and support.
                    </Text>
                </View>

                <View style={styles.actions}>
                    <View style={styles.card}>
                        <MaterialCommunityIcons name="account-heart" size={40} color={theme.colors.primary} style={{ marginBottom: 10 }} />
                        <Text variant="titleMedium" style={{ fontWeight: 'bold', marginBottom: 5 }}>Guidance Counselor</Text>
                        <Text variant="bodyMedium" style={{ marginBottom: 10, textAlign: 'center' }}>Talk privately with a mentor. Not the police.</Text>
                        <CustomButton onPress={() => alert('Opening chat with Counselor...')} mode="outlined">
                            Chat Now
                        </CustomButton>
                    </View>

                    <View style={styles.card}>
                        <MaterialCommunityIcons name="alert-circle" size={40} color={theme.colors.error} style={{ marginBottom: 10 }} />
                        <Text variant="titleMedium" style={{ fontWeight: 'bold', marginBottom: 5 }}>Report Bullying</Text>
                        <Text variant="bodyMedium" style={{ marginBottom: 10, textAlign: 'center' }}>Is someone pressuring you?</Text>
                        <CustomButton onPress={() => navigation.navigate('Report')} mode="outlined" color={theme.colors.error}>
                            Report Pressure
                        </CustomButton>
                    </View>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
    },
    header: {
        alignItems: 'center',
        marginBottom: 30,
    },
    actions: {
        gap: 20,
    },
    card: {
        padding: 20,
        backgroundColor: '#f9f9f9',
        borderRadius: 16,
        alignItems: 'center',
        elevation: 2,
    }
});
