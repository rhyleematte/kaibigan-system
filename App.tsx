import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { theme } from './src/theme/theme';

// Login
import { LoginScreen } from './src/screens/LoginScreen';

// Mobile User Screens
import { PatientHomeScreen } from './src/screens/PatientHomeScreen';
import { WhistleblowerHomeScreen } from './src/screens/WhistleblowerHomeScreen';
import { StatusTrackerScreen } from './src/screens/StatusTrackerScreen';
import { GuardianHomeScreen } from './src/screens/GuardianHomeScreen';

// Government Dashboards
import { CHODashboard } from './src/screens/dashboards/CHODashboard';
import { MayorDashboard } from './src/screens/dashboards/MayorDashboard';
import { PoliceDashboard } from './src/screens/dashboards/PoliceDashboard';
import { BarangayDashboard } from './src/screens/dashboards/BarangayDashboard';

// Legacy screens (keeping for reference)
import { DataPrivacyScreen } from './src/screens/DataPrivacyScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="Login"
            screenOptions={{
              headerStyle: { backgroundColor: theme.colors.primary },
              headerTintColor: '#fff',
              headerTitleStyle: { fontWeight: 'bold' },
            }}
          >
            {/* Login */}
            <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />

            {/* Mobile User Flows */}
            <Stack.Screen name="PatientHome" component={PatientHomeScreen} options={{ title: 'Recovery Dashboard' }} />
            <Stack.Screen name="WhistleblowerHome" component={WhistleblowerHomeScreen} options={{ title: 'Secure Report' }} />
            <Stack.Screen name="StatusTracker" component={StatusTrackerScreen} options={{ title: 'Report Status' }} />
            <Stack.Screen name="GuardianHome" component={GuardianHomeScreen} options={{ title: 'Guardian Mode' }} />

            {/* Government Dashboards */}
            <Stack.Screen name="CHODashboard" component={CHODashboard} options={{ title: 'CHO Dashboard' }} />
            <Stack.Screen name="MayorDashboard" component={MayorDashboard} options={{ title: "Mayor's Dashboard" }} />
            <Stack.Screen name="PoliceDashboard" component={PoliceDashboard} options={{ title: 'PNP Dashboard' }} />
            <Stack.Screen name="BarangayDashboard" component={BarangayDashboard} options={{ title: 'Barangay BADAC' }} />

            {/* Utility */}
            <Stack.Screen name="DataPrivacy" component={DataPrivacyScreen} options={{ title: 'Privacy Promise' }} />
          </Stack.Navigator>
        </NavigationContainer>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
