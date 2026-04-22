import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text, useTheme, DataTable, Card, Chip } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const MOCK_PATIENTS = [
    { id: 1, name: 'Juan Dela Cruz', address: 'Zone 4, Brgy. Concepcion', halt: 8.5, status: 'HIGH RISK' },
    { id: 2, name: 'Maria Santos', address: 'Zone 2, Brgy. Peñafrancia', halt: 3.2, status: 'STABLE' },
    { id: 3, name: 'Pedro Penduko', address: 'Zone 1, Brgy. Triangulo', halt: 6.1, status: 'MODERATE' },
];

export const CHODashboard = ({ navigation }: any) => {
    const theme = useTheme();

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'HIGH RISK': return '#DC2626';
            case 'MODERATE': return '#F59E0B';
            default: return '#059669';
        }
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: '#F0FDF4' }]}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <MaterialCommunityIcons name="hospital-box" size={40} color="#059669" />
                    <Text variant="headlineSmall" style={{ fontWeight: 'bold', color: '#059669', marginLeft: 10 }}>
                        City Health Office
                    </Text>
                </View>

                <Card style={styles.card}>
                    <Card.Title title="Patient Risk Monitor" titleVariant="titleMedium" />
                    <Card.Content>
                        <DataTable>
                            <DataTable.Header>
                                <DataTable.Title>Name</DataTable.Title>
                                <DataTable.Title>HALT Score</DataTable.Title>
                                <DataTable.Title>Status</DataTable.Title>
                            </DataTable.Header>
                            {MOCK_PATIENTS.map((patient) => (
                                <DataTable.Row key={patient.id}>
                                    <DataTable.Cell>{patient.name}</DataTable.Cell>
                                    <DataTable.Cell>{patient.halt}/10</DataTable.Cell>
                                    <DataTable.Cell>
                                        <Chip compact style={{ backgroundColor: getStatusColor(patient.status) }}>
                                            <Text style={{ color: '#fff', fontSize: 10 }}>{patient.status}</Text>
                                        </Chip>
                                    </DataTable.Cell>
                                </DataTable.Row>
                            ))}
                        </DataTable>
                    </Card.Content>
                </Card>

                <Card style={styles.card}>
                    <Card.Title title="Full Patient Details" titleVariant="titleMedium" />
                    <Card.Content>
                        {MOCK_PATIENTS.map((patient) => (
                            <View key={patient.id} style={styles.patientRow}>
                                <Text variant="bodyLarge" style={{ fontWeight: 'bold' }}>{patient.name}</Text>
                                <Text variant="bodySmall" style={{ color: '#666' }}>{patient.address}</Text>
                            </View>
                        ))}
                    </Card.Content>
                </Card>

                <Text variant="bodySmall" style={styles.footer}>
                    🔒 Full Clinical Access - Data Privacy Act Compliant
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
    patientRow: { paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#eee' },
    footer: { textAlign: 'center', color: '#666', marginTop: 10 },
});
