import React, { useState } from 'react';
import { ScrollView, StyleSheet, View, Alert } from 'react-native';
import { Text, useTheme, Card, Button } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { SoberRing } from '../components/SoberRing';
import { HaltSlider } from '../components/HaltSlider';
import { CustomButton } from '../components/CustomButton';

export const PatientHomeScreen = ({ navigation }: any) => {
    const theme = useTheme();
    const [hungry, setHungry] = useState(0);
    const [angry, setAngry] = useState(0);
    const [lonely, setLonely] = useState(0);
    const [tired, setTired] = useState(0);

    const handleSOSPress = () => {
        Alert.alert(
            'SOS Sent',
            'Your Social Worker and Family Buddy have been alerted. Someone will reach out shortly.\n\n⚠️ Police are NOT notified.',
            [{ text: 'OK' }]
        );
    };

    const handleCheckin = () => {
        let suggestions: string[] = [];
        if (angry >= 7) suggestions.push('🧘 Try a deep breathing exercise');
        if (hungry >= 7) suggestions.push('🍚 Nearest food bank: Brgy. Concepcion Center');
        if (lonely >= 7) suggestions.push('📞 Call your Support Buddy');
        if (tired >= 7) suggestions.push('😴 Consider resting before making decisions');

        if (suggestions.length > 0) {
            Alert.alert('Suggestions for You', suggestions.join('\n\n'));
        } else {
            Alert.alert('Great job!', 'You\'re doing well today. Keep it up! 💪');
        }
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <Text variant="headlineMedium" style={{ fontWeight: 'bold', color: theme.colors.primary }}>
                        Good Morning, Kaibigan
                    </Text>
                </View>

                <View style={styles.centerSection}>
                    <SoberRing days={45} />
                    <View style={styles.badge}>
                        <MaterialCommunityIcons name="medal" size={20} color="#FFD700" />
                        <Text variant="labelMedium" style={{ marginLeft: 4 }}>Iron Will Badge Earned!</Text>
                    </View>
                </View>

                <View style={styles.section}>
                    <Text variant="titleLarge" style={styles.sectionTitle}>Daily HALT Check-in</Text>
                    <HaltSlider label="Hungry" emoji="🍔" value={hungry} onValueChange={setHungry} />
                    <HaltSlider label="Angry" emoji="😡" value={angry} onValueChange={setAngry} />
                    <HaltSlider label="Lonely" emoji="😞" value={lonely} onValueChange={setLonely} />
                    <HaltSlider label="Tired" emoji="😴" value={tired} onValueChange={setTired} />
                    <CustomButton onPress={handleCheckin}>Save Check-in</CustomButton>
                </View>

                <View style={styles.sosSection}>
                    <CustomButton onPress={handleSOSPress} color="#DC2626" icon="alert-circle">
                        SOS - I Need Help Now
                    </CustomButton>
                    <Text variant="bodySmall" style={{ textAlign: 'center', color: '#666', marginTop: 8 }}>
                        Alerts Social Worker & Family only. Police are NOT notified.
                    </Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    scrollContent: { padding: 20 },
    header: { marginBottom: 20 },
    centerSection: { alignItems: 'center', marginBottom: 20 },
    badge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FEF3C7', padding: 8, borderRadius: 20, marginTop: 10 },
    section: { marginBottom: 24 },
    sectionTitle: { fontWeight: 'bold', marginBottom: 12 },
    sosSection: { marginTop: 10, paddingTop: 20, borderTopWidth: 1, borderTopColor: '#eee' },
});
