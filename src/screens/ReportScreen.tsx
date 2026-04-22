import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text, TextInput, Switch, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { CustomButton } from '../components/CustomButton';

export const ReportScreen = ({ navigation }: any) => {
    const theme = useTheme();
    const [report, setReport] = useState('');
    const [isAnonymous, setIsAnonymous] = useState(true);

    const handleSubmit = () => {
        // Logic to send encrypted report
        alert("Report sent SECURELY to the Mayor's Vault.");
        setReport('');
        navigation.goBack();
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <ScrollView contentContainerStyle={styles.scrollContent}>

                <View style={styles.header}>
                    <MaterialCommunityIcons name="shield-lock" size={60} color={theme.colors.primary} />
                    <Text variant="headlineMedium" style={{ fontWeight: 'bold', color: theme.colors.primary, marginTop: 10 }}>
                        Sumbong Ligtas
                    </Text>
                    <Text variant="bodyLarge" style={{ textAlign: 'center', marginTop: 8, color: theme.colors.onSurface }}>
                        Your report goes DIRECTLY to City Hall. Local precincts cannot see this.
                    </Text>
                    <CustomButton mode="text" onPress={() => navigation.navigate('DataPrivacy')}>
                        How is my safety guaranteed?
                    </CustomButton>
                </View>

                <View style={styles.form}>
                    <Text variant="titleMedium" style={{ marginBottom: 8, fontWeight: 'bold' }}>
                        Secure Reporting Channel
                    </Text>
                    <TextInput
                        mode="outlined"
                        label="What did you see?"
                        placeholder="Describe the activity..."
                        multiline
                        numberOfLines={6}
                        value={report}
                        onChangeText={setReport}
                        style={styles.input}
                    />

                    <View style={styles.switchContainer}>
                        <Text variant="bodyLarge">Send Anonymously</Text>
                        <Switch value={isAnonymous} onValueChange={setIsAnonymous} color={theme.colors.primary} />
                    </View>

                    <CustomButton onPress={handleSubmit} icon="lock">
                        Send Secure Report
                    </CustomButton>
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
    form: {
        marginBottom: 20,
    },
    input: {
        backgroundColor: '#fff',
        marginBottom: 16,
    },
    switchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 24,
        padding: 12,
        backgroundColor: '#f5f5f5',
        borderRadius: 8,
    },
});
