import React, { useState } from 'react';
import { ScrollView, StyleSheet, View, TouchableOpacity } from 'react-native';
import { Text, TextInput, useTheme, Divider } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { CustomButton } from '../components/CustomButton';

const MOBILE_USERS = [
    { id: 'patient', label: 'Recovery', description: 'Drug surrender / Rehab', icon: 'heart-pulse', color: '#0052CC', screen: 'PatientHome' },
    { id: 'whistleblower', label: 'Report', description: 'Report drug activity', icon: 'shield-alert', color: '#FF8C00', screen: 'WhistleblowerHome' },
    { id: 'guardian', label: 'Guardian', description: 'Family check-in', icon: 'account-heart', color: '#6B21A8', screen: 'GuardianHome' },
];

const GOVERNMENT_USERS = [
    { id: 'cho', label: 'Health Office', description: 'Full clinical access', icon: 'hospital-box', color: '#059669', screen: 'CHODashboard' },
    { id: 'mayor', label: "Mayor's Office", description: 'Intel & analytics', icon: 'city', color: '#DC2626', screen: 'MayorDashboard' },
    { id: 'police', label: 'Police (PNP)', description: 'Status only', icon: 'police-badge', color: '#1E3A8A', screen: 'PoliceDashboard' },
    { id: 'barangay', label: 'Barangay', description: 'Task-based', icon: 'home-group', color: '#78716C', screen: 'BarangayDashboard' },
];

export const LoginScreen = ({ navigation }: any) => {
    const theme = useTheme();
    const [phoneNumber, setPhoneNumber] = useState('');
    const [selectedRole, setSelectedRole] = useState<string | null>(null);

    const handleLogin = () => {
        if (!selectedRole) {
            alert('Please select your role');
            return;
        }
        const allRoles = [...MOBILE_USERS, ...GOVERNMENT_USERS];
        const role = allRoles.find(r => r.id === selectedRole);
        if (role) {
            navigation.navigate(role.screen);
        }
    };

    const renderRoleCard = (role: typeof MOBILE_USERS[0], compact = false) => (
        <TouchableOpacity
            key={role.id}
            style={[
                styles.roleCard,
                compact && styles.roleCardCompact,
                { borderColor: selectedRole === role.id ? role.color : '#e5e5e5' },
                selectedRole === role.id && { backgroundColor: `${role.color}15` }
            ]}
            onPress={() => setSelectedRole(role.id)}
            activeOpacity={0.7}
        >
            <MaterialCommunityIcons name={role.icon as any} size={compact ? 24 : 28} color={role.color} />
            <View style={[styles.roleText, compact && { marginLeft: 10 }]}>
                <Text variant={compact ? "bodyMedium" : "titleSmall"} style={{ fontWeight: 'bold' }}>{role.label}</Text>
                {!compact && <Text variant="bodySmall" style={{ color: '#666' }}>{role.description}</Text>}
            </View>
            {selectedRole === role.id && (
                <MaterialCommunityIcons name="check-circle" size={20} color={role.color} />
            )}
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: '#FAFAFA' }]}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Header */}
                <View style={styles.header}>
                    <Text variant="displaySmall" style={{ fontWeight: 'bold', color: theme.colors.primary }}>
                        KAIBIGAN
                    </Text>
                    <Text variant="bodyMedium" style={{ color: '#666', marginTop: 4 }}>
                        Restoring Trust. Rebuilding Lives.
                    </Text>
                </View>

                {/* Phone Input */}
                <TextInput
                    mode="outlined"
                    label="Phone Number"
                    placeholder="09XX XXX XXXX"
                    keyboardType="phone-pad"
                    value={phoneNumber}
                    onChangeText={setPhoneNumber}
                    style={styles.input}
                    left={<TextInput.Icon icon="phone" />}
                />

                {/* Mobile Users */}
                <Text variant="labelLarge" style={styles.sectionLabel}>👤 Citizen Users</Text>
                {MOBILE_USERS.map(role => renderRoleCard(role))}

                <Divider style={styles.divider} />

                {/* Government Users */}
                <Text variant="labelLarge" style={styles.sectionLabel}>🏛️ Government Officials</Text>
                <View style={styles.govGrid}>
                    {GOVERNMENT_USERS.map(role => renderRoleCard(role, true))}
                </View>

                <CustomButton onPress={handleLogin} style={{ marginTop: 20 }}>
                    Login
                </CustomButton>

                <Text variant="bodySmall" style={styles.footer}>
                    🔒 Secure • Anonymous • Data Privacy Act Compliant
                </Text>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    scrollContent: { padding: 20 },
    header: { alignItems: 'center', marginBottom: 24, marginTop: 10 },
    input: { backgroundColor: '#fff', marginBottom: 20 },
    sectionLabel: { fontWeight: 'bold', marginBottom: 10, color: '#444' },
    roleCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 14,
        backgroundColor: '#fff',
        borderRadius: 10,
        borderWidth: 2,
        marginBottom: 8,
    },
    roleCardCompact: {
        width: '48%',
        padding: 10,
    },
    roleText: { flex: 1, marginLeft: 12 },
    divider: { marginVertical: 16 },
    govGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
    footer: { textAlign: 'center', color: '#999', marginTop: 16 },
});
