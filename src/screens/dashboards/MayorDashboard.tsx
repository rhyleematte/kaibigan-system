import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text, useTheme, DataTable, Card, Chip } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const MOCK_REPORTS = [
    { id: '#TIP-992', location: 'Zone 4, Brgy. Concepcion', subject: 'Police Asset', status: 'Investigating' },
    { id: '#TIP-887', location: 'Zone 2, Brgy. Peñafrancia', subject: 'Pusher', status: 'Received' },
];

const HEATMAP_DATA = [
    { barangay: 'Brgy. Concepcion', reports: 12, relapse: '40%', risk: 'HIGH' },
    { barangay: 'Brgy. Peñafrancia', reports: 5, relapse: '15%', risk: 'LOW' },
    { barangay: 'Brgy. Triangulo', reports: 8, relapse: '25%', risk: 'MODERATE' },
];

export const MayorDashboard = ({ navigation }: any) => {
    const theme = useTheme();

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: '#FEF2F2' }]}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <MaterialCommunityIcons name="city" size={40} color="#DC2626" />
                    <Text variant="headlineSmall" style={{ fontWeight: 'bold', color: '#DC2626', marginLeft: 10 }}>
                        Mayor's Task Force
                    </Text>
                </View>

                <Card style={styles.card}>
                    <Card.Title title="📍 Risk Heatmap by Barangay" titleVariant="titleMedium" />
                    <Card.Content>
                        <DataTable>
                            <DataTable.Header>
                                <DataTable.Title>Barangay</DataTable.Title>
                                <DataTable.Title numeric>Reports</DataTable.Title>
                                <DataTable.Title numeric>Relapse</DataTable.Title>
                            </DataTable.Header>
                            {HEATMAP_DATA.map((row, i) => (
                                <DataTable.Row key={i}>
                                    <DataTable.Cell>{row.barangay}</DataTable.Cell>
                                    <DataTable.Cell numeric>{row.reports}</DataTable.Cell>
                                    <DataTable.Cell numeric>
                                        <Text style={{ color: row.risk === 'HIGH' ? '#DC2626' : row.risk === 'MODERATE' ? '#F59E0B' : '#059669' }}>
                                            {row.relapse}
                                        </Text>
                                    </DataTable.Cell>
                                </DataTable.Row>
                            ))}
                        </DataTable>
                    </Card.Content>
                </Card>

                <Card style={styles.card}>
                    <Card.Title title="🚨 Sumbong Ligtas Reports" titleVariant="titleMedium" />
                    <Card.Content>
                        {MOCK_REPORTS.map((report) => (
                            <View key={report.id} style={styles.reportRow}>
                                <View>
                                    <Text variant="bodyLarge" style={{ fontWeight: 'bold' }}>{report.id}</Text>
                                    <Text variant="bodySmall">{report.location} • {report.subject}</Text>
                                </View>
                                <Chip compact>{report.status}</Chip>
                            </View>
                        ))}
                    </Card.Content>
                </Card>

                <Text variant="bodySmall" style={styles.footer}>
                    🔒 Intel Only - No Medical Records Access
                </Text>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    scrollContent: { padding: 20 },
    header: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
    card: { marginBottom: 16 },
    reportRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#eee' },
    footer: { textAlign: 'center', color: '#666', marginTop: 10 },
});
