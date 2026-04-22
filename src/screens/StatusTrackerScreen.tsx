import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text, useTheme, Card } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface Props {
    route: any;
    navigation: any;
}

export const StatusTrackerScreen = ({ route }: Props) => {
    const theme = useTheme();
    const { refNumber, bypassPrecinct } = route.params || { refNumber: '#TIP-0000', bypassPrecinct: true };

    const statuses = [
        { label: 'Report Submitted', done: true, icon: 'check-circle' },
        { label: bypassPrecinct ? "Received by Mayor's Office" : 'Received by Precinct', done: true, icon: 'office-building' },
        { label: 'Investigation Ongoing', done: false, icon: 'magnify' },
        { label: 'Case Resolved', done: false, icon: 'shield-check' },
    ];

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <MaterialCommunityIcons name="clipboard-check" size={60} color={theme.colors.primary} />
                    <Text variant="headlineMedium" style={{ fontWeight: 'bold', color: theme.colors.primary, marginTop: 10 }}>
                        Report Status
                    </Text>
                    <Text variant="titleLarge" style={{ color: theme.colors.secondary, marginTop: 8 }}>
                        {refNumber}
                    </Text>
                </View>

                <View style={styles.timeline}>
                    {statuses.map((status, index) => (
                        <View key={index} style={styles.timelineItem}>
                            <View style={[styles.dot, { backgroundColor: status.done ? theme.colors.primary : '#ccc' }]}>
                                <MaterialCommunityIcons name={status.icon as any} size={16} color="#fff" />
                            </View>
                            {index < statuses.length - 1 && (
                                <View style={[styles.line, { backgroundColor: status.done ? theme.colors.primary : '#ccc' }]} />
                            )}
                            <Text variant="bodyLarge" style={{ marginLeft: 16, color: status.done ? '#000' : '#999' }}>
                                {status.label}
                            </Text>
                        </View>
                    ))}
                </View>

                <Card style={styles.infoCard}>
                    <Card.Content>
                        <Text variant="bodyMedium" style={{ color: '#666' }}>
                            Your identity remains anonymous. Only the {bypassPrecinct ? "Mayor's Task Force" : "local precinct"} can see this report.
                        </Text>
                    </Card.Content>
                </Card>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    scrollContent: { padding: 20 },
    header: { alignItems: 'center', marginBottom: 30 },
    timeline: { marginBottom: 30 },
    timelineItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 20, position: 'relative' },
    dot: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
    line: { position: 'absolute', left: 15, top: 32, width: 2, height: 30 },
    infoCard: { backgroundColor: '#E0F2FE' },
});
