import React, { useState } from 'react';
import { ScrollView, StyleSheet, View, Alert } from 'react-native';
import { Text, useTheme, TextInput } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { HaltSlider } from '../components/HaltSlider';
import { CustomButton } from '../components/CustomButton';

export const GuardianHomeScreen = ({ navigation }: any) => {
    const theme = useTheme();
    const [patientName, setPatientName] = useState('Juan');
    const [hungry, setHungry] = useState(0);
    const [angry, setAngry] = useState(0);
    const [lonely, setLonely] = useState(0);
    const [tired, setTired] = useState(0);

    const handleSubmit = () => {
        const riskLevel = (hungry + angry + lonely + tired) / 4;
        const riskLabel = riskLevel >= 7 ? 'HIGH RISK' : riskLevel >= 4 ? 'MODERATE' : 'STABLE';

        Alert.alert(
            'Proxy Check-in Saved',
            `Status for ${patientName}: ${riskLabel}\n\nCity Health Office has been notified.`,
            [{ text: 'OK' }]
        );
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <MaterialCommunityIcons name="account-heart" size={60} color="#6B21A8" />
                    <Text variant="headlineMedium" style={{ fontWeight: 'bold', color: '#6B21A8', marginTop: 10 }}>
                        Family Guardian Mode
                    </Text>
                    <Text variant="bodyLarge" style={{ textAlign: 'center', marginTop: 8, color: theme.colors.onSurface }}>
                        Check in on behalf of your loved one.
                    </Text>
                </View>

                <View style={styles.form}>
                    <TextInput
                        mode="outlined"
                        label="Patient's Name/Alias"
                        value={patientName}
                        onChangeText={setPatientName}
                        style={styles.input}
                    />

                    <Text variant="titleMedium" style={styles.sectionTitle}>How is {patientName} feeling today?</Text>

                    <HaltSlider label="Hungry" emoji="🍔" value={hungry} onValueChange={setHungry} />
                    <HaltSlider label="Angry/Irritable" emoji="😡" value={angry} onValueChange={setAngry} />
                    <HaltSlider label="Lonely/Isolated" emoji="😞" value={lonely} onValueChange={setLonely} />
                    <HaltSlider label="Tired/Exhausted" emoji="😴" value={tired} onValueChange={setTired} />

                    <CustomButton onPress={handleSubmit} color="#6B21A8">
                        Submit Proxy Check-in
                    </CustomButton>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    scrollContent: { padding: 20 },
    header: { alignItems: 'center', marginBottom: 30 },
    form: { marginBottom: 20 },
    input: { backgroundColor: '#fff', marginBottom: 16 },
    sectionTitle: { fontWeight: 'bold', marginBottom: 12 },
});
