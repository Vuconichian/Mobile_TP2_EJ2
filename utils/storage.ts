import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'scannedHistory';

export const loadScannedHistory = async (): Promise<string[]> => {
  try {
    const history = await AsyncStorage.getItem(STORAGE_KEY);
    return history ? JSON.parse(history) : [];
  } catch (e) {
    console.error('Failed to load scanned history', e);
    return [];
  }
};

export const saveScannedHistory = async (data: string, currentHistory: string[]): Promise<string[]> => {
  try {
    const newHistory = [data, ...currentHistory].slice(0, 10);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
    return newHistory;
  } catch (e) {
    console.error('Failed to save scanned history', e);
    return currentHistory;
  }
};