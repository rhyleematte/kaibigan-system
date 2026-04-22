import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text, TextInput, Switch, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { CustomButton } from '../components/CustomButton';

export const WhistleblowerHomeScreen = ({ navigation }: any) => {
    const theme = useTheme();
    const [report, setReport] = useState('');
    const [bypassPrecinct, setBypassPrecinct] = useState(true);
    const [isAnonymous, setIsAnonymous] = useState(true);

    const handleSubmit = () => {
        const refNumber = `#TIP-${Math.floor(Math.random() * 9000) + 1000}`;
        navigation.navigate('StatusTracker', { refNumber, bypassPrecinct });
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
                        Report drug activity securely and anonymously.
                    </Text>
                </View>

                <View style={styles.form}>
                    <TextInput
                        mode="outlined"
                        label="What did you see?"
                        placeholder="e.g., Selling shabu at Zone 4, near the basketball court..."
                        multiline
                        numberOfLines={6}
                        value={report}
                        onChangeText={setReport}
                        style={styles.input}
                    />

                    <View style={styles.toggleContainer}>
                        <View>
                            <Text variant="bodyLarge" style={{ fontWeight: 'bold' }}>Bypass Local Precinct</Text>
                            <Text variant="bodySmall" style={{ color: '#666' }}>Send directly to City Hall</Text>
                        </View>
                        <Switch value={bypassPrecinct} onValueChange={setBypassPrecinct} color={theme.colors.secondary} />
                    </View>

                    <View style={styles.toggleContainer}>
                        <Text variant="bodyLarge">Send Anonymously</Text>
                        <Switch value={isAnonymous} onValueChange={setIsAnonymous} color={theme.colors.primary} />
                    </View>

                    <CustomButton onPress={() => { }} mode="outlined" icon="camera">
                        Attach Photo/Video
                    </CustomButton>

                    <CustomButton onPress={handleSubmit} icon="lock">
                        Send Secure Report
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
    toggleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 16,
        padding: 12,
        backgroundColor: '#f5f5f5',
        borderRadius: 8,
    },
});
