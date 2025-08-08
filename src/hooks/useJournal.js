import AsyncStorage from '@react-native-async-storage/async-storage';

export const useJournal = () => {
  const saveJournal = async (key, text) => {
    await AsyncStorage.setItem(key, text);
  };

  const getJournal = async () => {
    return await AsyncStorage.getItem(key);
  };

  return { saveJournal, getJournal };
};
