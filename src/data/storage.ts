import AsyncStorage from '@react-native-async-storage/async-storage';

// Keys for storage
const STORAGE_KEYS = {
    USER_PROFILE: 'kaibigan_user_profile',
    CHECKINS: 'kaibigan_checkins',
    REPORTS: 'kaibigan_reports_queue', // For offline reports to be synced later
};

/**
 * Save user profile data locally
 */
export const saveUserProfile = async (profile: any) => {
    try {
        const jsonValue = JSON.stringify(profile);
        await AsyncStorage.setItem(STORAGE_KEYS.USER_PROFILE, jsonValue);
    } catch (e) {
        console.error("Error saving profile", e);
    }
};

/**
 * Get user profile data
 */
export const getUserProfile = async () => {
    try {
        const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.USER_PROFILE);
        return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (e) {
        console.error("Error reading profile", e);
        return null;
    }
};

/**
 * Save a daily HALT check-in
 */
export const saveCheckin = async (checkin: any) => {
    try {
        const existingcheckinsStr = await AsyncStorage.getItem(STORAGE_KEYS.CHECKINS);
        const checkins = existingcheckinsStr ? JSON.parse(existingcheckinsStr) : [];
        checkins.push({ timestamp: new Date().toISOString(), ...checkin });
        await AsyncStorage.setItem(STORAGE_KEYS.CHECKINS, JSON.stringify(checkins));
        console.log("Check-in saved locally");
    } catch (e) {
        console.error("Error saving checkin", e);
    }
};

/**
 * Queue a secure report if offline (Mock implementation of finding connectivity)
 */
export const queueSecureReport = async (report: any) => {
    try {
        // In a real app, we check NetInfo here.
        // For now, we save everything to the "Queue" as if we might be offline.
        const existingReportsStr = await AsyncStorage.getItem(STORAGE_KEYS.REPORTS);
        const reports = existingReportsStr ? JSON.parse(existingReportsStr) : [];
        reports.push({
            id: Date.now().toString(),
            content: report, // encrypted content
            status: 'pending_sync'
        });
        await AsyncStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(reports));
        console.log("Report queued for sync");
    } catch (e) {
        console.error("Error queueing report", e);
    }
};
