import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text, useTheme, DataTable, Card, Chip } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const CLEARANCE_LIST = [
    { name: 'Juan Dela Cruz', status: 'REHAB ONGOING', color: '#F59E0B', icon: 'clock-outline' },
    { name: 'Pedro Penduko', status: 'CLEARED', color: '#059669', icon: 'check-circle' },
    { name: 'Maria Clara', status: 'DROPPED OUT', color: '#DC2626', icon: 'alert-circle' },
];

export const PoliceDashboard = ({ navigation }: any) => {
    const theme = useTheme();

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: '#EFF6FF' }]}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <MaterialCommunityIcons name="police-badge" size={40} color="#1E3A8A" />
                    <Text variant="headlineSmall" style={{ fontWeight: 'bold', color: '#1E3A8A', marginLeft: 10 }}>
                        PNP Clearance View
                    </Text>
                </View>

                <Card style={styles.card}>
                    <Card.Title title="Rehabilitation Status List" titleVariant="titleMedium" />
                    <Card.Content>
                        <DataTable>
                            <DataTable.Header>
                                <DataTable.Title>Name</DataTable.Title>
                                <DataTable.Title>Status</DataTable.Title>
                            </DataTable.Header>
                            {CLEARANCE_LIST.map((person, i) => (
                                <DataTable.Row key={i}>
                                    <DataTable.Cell>{person.name}</DataTable.Cell>
                                    <DataTable.Cell>
                                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                            <MaterialCommunityIcons name={person.icon as any} size={16} color={person.color} />
                                            <Text style={{ marginLeft: 4, color: person.color, fontWeight: 'bold', fontSize: 12 }}>
                                                {person.status}
                                            </Text>
                                        </View>
                                    </DataTable.Cell>
                                </DataTable.Row>
                            ))}
                        </DataTable>
                    </Card.Content>
                </Card>

                <Card style={[styles.card, { backgroundColor: '#FEF3C7' }]}>
                    <Card.Content>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <MaterialCommunityIcons name="shield-alert" size={24} color="#B45309" />
                            <Text variant="bodyMedium" style={{ marginLeft: 10, flex: 1 }}>
                                <Text style={{ fontWeight: 'bold' }}>Note:</Text> You can only see clearance status.
                                HALT scores and medical records are NOT accessible.
                            </Text>
                        </View>
                    </Card.Content>
                </Card>

                <Text variant="bodySmall" style={styles.footer}>
                    🔒 Status Only - No Medical Records Access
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
    footer: { textAlign: 'center', color: '#666', marginTop: 10 },
});
