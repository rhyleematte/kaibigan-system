import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text, useTheme, Card, Chip } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { CustomButton } from '../../components/CustomButton';

const TASKS = [
    { id: 'T-001', type: 'Food Delivery', description: 'Deliver 1 Food Pack to House #44, Zone 2', priority: 'Normal' },
    { id: 'T-002', type: 'Escort', description: 'Escort Social Worker to Zone 5 for home visit', priority: 'Urgent' },
    { id: 'T-003', type: 'Wellness Check', description: 'Visit House #12, Zone 3 - no contact in 3 days', priority: 'Normal' },
];

export const BarangayDashboard = ({ navigation }: any) => {
    const theme = useTheme();

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: '#F5F5F4' }]}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <MaterialCommunityIcons name="home-group" size={40} color="#78716C" />
                    <Text variant="headlineSmall" style={{ fontWeight: 'bold', color: '#78716C', marginLeft: 10 }}>
                        Barangay BADAC
                    </Text>
                </View>

                <Text variant="titleMedium" style={styles.sectionTitle}>📋 Your Tasks Today</Text>

                {TASKS.map((task) => (
                    <Card key={task.id} style={styles.taskCard}>
                        <Card.Content>
                            <View style={styles.taskHeader}>
                                <Chip compact style={{ backgroundColor: task.priority === 'Urgent' ? '#FEE2E2' : '#E0E7FF' }}>
                                    {task.priority}
                                </Chip>
                                <Text variant="labelSmall" style={{ color: '#666' }}>{task.id}</Text>
                            </View>
                            <Text variant="titleMedium" style={{ fontWeight: 'bold', marginVertical: 8 }}>{task.type}</Text>
                            <Text variant="bodyMedium" style={{ color: '#666' }}>{task.description}</Text>
                            <CustomButton mode="outlined" onPress={() => { }}>Mark as Done</CustomButton>
                        </Card.Content>
                    </Card>
                ))}

                <Card style={[styles.card, { backgroundColor: '#DBEAFE' }]}>
                    <Card.Content>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <MaterialCommunityIcons name="information" size={24} color="#1E40AF" />
                            <Text variant="bodyMedium" style={{ marginLeft: 10, flex: 1 }}>
                                You receive tasks from the Health Office. Patient names and reports are NOT visible to you.
                            </Text>
                        </View>
                    </Card.Content>
                </Card>

                <Text variant="bodySmall" style={styles.footer}>
                    🔒 Task-Based Access Only
                </Text>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    scrollContent: { padding: 20 },
    header: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
    sectionTitle: { fontWeight: 'bold', marginBottom: 12 },
    taskCard: { marginBottom: 12 },
    taskHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    card: { marginBottom: 16 },
    footer: { textAlign: 'center', color: '#666', marginTop: 10 },
});
