import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text, useTheme, Card } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export const DataPrivacyScreen = () => {
    const theme = useTheme();

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <ScrollView contentContainerStyle={styles.scrollContent}>

                <View style={styles.header}>
                    <MaterialCommunityIcons name="database-lock" size={60} color={theme.colors.primary} />
                    <Text variant="headlineMedium" style={{ fontWeight: 'bold', color: theme.colors.primary, marginTop: 10, textAlign: 'center' }}>
                        The Integrity Ecosystem
                    </Text>
                    <Text variant="bodyLarge" style={{ textAlign: 'center', marginTop: 8, color: theme.colors.onSurface }}>
                        How we protect your data.
                    </Text>
                </View>

                <View style={styles.diagram}>
                    <View style={styles.node}>
                        <Text variant="labelLarge">User Data</Text>
                    </View>
                    <MaterialCommunityIcons name="arrow-down-bold" size={24} color="#ccc" />
                    <View style={[styles.node, { backgroundColor: '#333', borderColor: theme.colors.primary, borderWidth: 2 }]}>
                        <MaterialCommunityIcons name="safe" size={24} color="#fff" />
                        <Text variant="labelLarge" style={{ color: '#fff' }}>Encrypted Vault</Text>
                    </View>

                    <View style={styles.branches}>
                        <MaterialCommunityIcons name="arrow-bottom-left-bold-outline" size={30} color="#ccc" />
                        <MaterialCommunityIcons name="arrow-down-bold-outline" size={30} color="#ccc" style={{ marginHorizontal: 20 }} />
                        <MaterialCommunityIcons name="arrow-bottom-right-bold-outline" size={30} color="#ccc" />
                    </View>

                    <View style={styles.destinations}>
                        <Card style={styles.destCard}>
                            <Card.Content style={styles.cardContent}>
                                <MaterialCommunityIcons name="hospital-box" size={30} color={theme.colors.primary} />
                                <Text style={styles.cardTitle}>City Health</Text>
                                <Text variant="bodySmall" style={{ color: 'green' }}>Full Access</Text>
                            </Card.Content>
                        </Card>

                        <Card style={styles.destCard}>
                            <Card.Content style={styles.cardContent}>
                                <MaterialCommunityIcons name="police-badge" size={30} color={theme.colors.error} />
                                <Text style={styles.cardTitle}>Police</Text>
                                <Text variant="bodySmall" style={{ color: 'orange' }}>Status ONLY</Text>
                            </Card.Content>
                        </Card>

                        <Card style={styles.destCard}>
                            <Card.Content style={styles.cardContent}>
                                <MaterialCommunityIcons name="city" size={30} color="purple" />
                                <Text style={styles.cardTitle}>Mayor</Text>
                                <Text variant="bodySmall" style={{ color: 'purple' }}>Analytics</Text>
                            </Card.Content>
                        </Card>
                    </View>
                </View>

                <View style={styles.info}>
                    <Text variant="bodyMedium">
                        * Your name is NEVER shared with the police. They only see if you are "Cleared" or "Not Cleared".
                    </Text>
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
    diagram: {
        alignItems: 'center',
        marginBottom: 30,
    },
    node: {
        padding: 15,
        backgroundColor: '#f0f0f0',
        borderRadius: 8,
        marginBottom: 5,
        width: 150,
        alignItems: 'center',
    },
    branches: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        paddingHorizontal: 20,
        marginBottom: 5,
    },
    destinations: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        gap: 5,
    },
    destCard: {
        flex: 1,
        alignItems: 'center',
    },
    cardContent: {
        alignItems: 'center',
        padding: 5,
    },
    cardTitle: {
        fontWeight: 'bold',
        marginTop: 5,
        fontSize: 12,
        textAlign: 'center',
    },
    info: {
        padding: 15,
        backgroundColor: '#e3f2fd',
        borderRadius: 8,
    }
});
