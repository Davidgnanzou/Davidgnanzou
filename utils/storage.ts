import AsyncStorage from '@react-native-async-storage/async-storage';

const BANKROLL_STORAGE_KEY = '@bankroll_data';

/**
 * Saves the bankroll data to AsyncStorage.
 * @param {Object} bankroll - The bankroll data to save.
 */
export const saveBankrollData = async (bankroll) => {
    try {
        const jsonValue = JSON.stringify(bankroll);
        await AsyncStorage.setItem(BANKROLL_STORAGE_KEY, jsonValue);
    } catch (e) {
        // saving error
        console.error('Failed to save bankroll data:', e);
    }
};

/**
 * Loads the bankroll data from AsyncStorage.
 * @returns {Object|null} - The loaded bankroll data or null if not found.
 */
export const loadBankrollData = async () => {
    try {
        const jsonValue = await AsyncStorage.getItem(BANKROLL_STORAGE_KEY);
        return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (e) {
        // loading error
        console.error('Failed to load bankroll data:', e);
        return null;
    }
};
