import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SoberRing } from '../components/SoberRing';
import { HaltSlider } from '../components/HaltSlider';
import { CustomButton } from '../components/CustomButton';

// Mock user data
const USER_NAME = "Juan";

export const HomeScreen = ({ navigation }: any) => {
    const theme = useTheme();

    // HALT State
    const [hungry, setHungry] = useState(0);
    const [angry, setAngry] = useState(0);
    const [lonely, setLonely] = useState(0);
    const [tired, setTired] = useState(0);

    const handleSubmitCheckin = () => {
        // Logic to save check-in
        console.log("Check-in:", { hungry, angry, lonely, tired });
        alert("Check-in saved! Keep it up!");
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <ScrollView contentContainerStyle={styles.scrollContent}>

                {/* Header */}
                <View style={styles.header}>
                    <Text variant="headlineMedium" style={{ fontWeight: 'bold', color: theme.colors.primary }}>
                        Good Morning, {USER_NAME}
                    </Text>
                    <Text variant="bodyLarge" style={{ color: theme.colors.onSurface }}>
                        Stay strong today.
                    </Text>
                </View>

                {/* Gamification */}
                <View style={styles.centerSection}>
                    <SoberRing days={42} />
                </View>

                {/* HALT Check-in */}
                <View style={styles.section}>
                    <Text variant="titleLarge" style={styles.sectionTitle}>Daily Check-in (HALT)</Text>
                    <HaltSlider label="Hungry" emoji="🍔" value={hungry} onValueChange={setHungry} />
                    <HaltSlider label="Angry" emoji="😡" value={angry} onValueChange={setAngry} />
                    <HaltSlider label="Lonely" emoji="😞" value={lonely} onValueChange={setLonely} />
                    <HaltSlider label="Tired" emoji="😴" value={tired} onValueChange={setTired} />

                    <CustomButton onPress={handleSubmitCheckin}>
                        Save Check-in
                    </CustomButton>
                </View>

                {/* Quick Actions (Navigation Placeholders) */}
                <View style={styles.section}>
                    <Text variant="titleMedium" style={styles.sectionTitle}>Quick Actions</Text>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 10 }}>
                        <View style={{ flex: 1 }}>
                            <CustomButton mode="outlined" onPress={() => navigation.navigate('Report')} color={theme.colors.error}>
                                Report
                            </CustomButton>
                        </View>
                        <View style={{ flex: 1 }}>
                            <CustomButton mode="outlined" onPress={() => navigation.navigate('YouthGuard')}>
                                Youth Guard
                            </CustomButton>
                        </View>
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
        marginBottom: 20,
    },
    centerSection: {
        alignItems: 'center',
        marginBottom: 20,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontWeight: 'bold',
        marginBottom: 12,
    },
});
