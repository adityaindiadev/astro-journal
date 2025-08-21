import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useContext, useEffect, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import NotificationModal from '../components/NotificationModal';
import Toast from '../components/Toast';
import { AppContext } from '../context/AppContext';
import { useJournal } from '../hooks/useJournal';

const JournalScreen = () => {
  const { selectedSign } = useContext(AppContext);
  const today = new Date().toDateString();
  const { saveJournal } = useJournal();

  const [entry, setEntry] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMsg, setToastMsg] = useState('Journal saved!');
  const [previousEntries, setPreviousEntries] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedJournalText, setSelectedJournalText] = useState('');

  useEffect(() => {
    (async () => {
      await fetchPreviousEntries();
    })();
  }, []);

  const handleSave = async () => {
    const todayStr = new Date().toDateString();
    const journalKey = `journal_${selectedSign}_${todayStr}`;
    await saveJournal(journalKey, entry);
    setEntry('')
    setToastMsg('Journal saved!')
    setToastVisible(true);
    await fetchPreviousEntries();
  };

  const fetchPreviousEntries = async () => {
    const allKeys = await AsyncStorage.getAllKeys();
    // const journalKeys = allKeys.filter((key) =>
    //   key.startsWith(`journal_${selectedSign}_`)
    // );

    const entries = await AsyncStorage.multiGet(allKeys);
    const parsed = entries.map(([key, value]) => ({
      date: key.split('_').slice(-1)[0],
      content: value,
      selectedSign: key.split('_')[1]
    }));

    const sorted = parsed.sort((a, b) =>
      new Date(b.date) - new Date(a.date)
    );

    setPreviousEntries(sorted);
  };

  function capitalizeFirstLetter(str) {
  if (!str) return ''; // handle empty string
  return str.charAt(0).toUpperCase() + str.slice(1);
}

  return (
    <>
      <View style={styles.container}>
        <Toast visible={toastVisible} setVisible={setToastVisible} message={toastMsg} />
        <ScrollView style={{ flex: 1 }}>
          <Text style={styles.title}>Your Journal</Text>
          <Text style={styles.subTitle}>for {today}</Text>

          <TextInput
            style={styles.input}
            multiline
            placeholder="Write your thoughts..."
            placeholderTextColor="#aaa"
            value={entry}
            onChangeText={(text) => setEntry(text)}
          />

          <TouchableOpacity style={styles.button} onPress={handleSave}>
            <Text style={styles.buttonText}>💾 Save Entry</Text>
          </TouchableOpacity>

          {previousEntries.length > 0 && (
            <View style={styles.history}>
              <Text style={styles.historyTitle}>📜 Previous Entries</Text>
              {previousEntries.map((entry, idx) => (
                <View key={idx} style={styles.entryCard}>
                  <View style={styles.entryHeader}>
                    <Text style={styles.entryDate}>{`${entry.date} (${capitalizeFirstLetter(entry.selectedSign)})`}</Text>
                    <TouchableOpacity
                      onPress={() => {
                        setSelectedJournalText(entry.content);
                        setModalVisible(true);
                      }}
                    >
                      <Ionicons name="notifications-outline" size={20} color="#ffb347" />
                    </TouchableOpacity>
                  </View>
                  <Text style={styles.entryContent}>{entry.content}</Text>
                </View>
              ))}
            </View>
          )}
        </ScrollView>
      </View>
      <NotificationModal
        visible={modalVisible}
        onSuccess={() => {
          setModalVisible(false)
          setToastVisible(true)
          setToastMsg('Reminder Created!')
        }}
        onClose={() => setModalVisible(false)}
        journalText={selectedJournalText}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1e1e2f',
    flex: 1,
    padding: 20,
  },
  title: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subTitle: {
    color: '#ffb347',
    fontSize: 14,
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#2c2c3e',
    color: '#fff',
    borderRadius: 10,
    height: 300,
    padding: 15,
    fontSize: 15,
    textAlignVertical: 'top',
    marginBottom: 24,
  },
  button: {
    backgroundColor: '#ffb347',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#1e1e2f',
    fontWeight: 'bold',
    fontSize: 16,
  },
  history: {
    marginTop: 30,
  },
  historyTitle: {
    color: '#fff',
    fontSize: 18,
    marginBottom: 10,
    fontWeight: 'bold',
  },
  entryCard: {
    backgroundColor: '#2c2c3e',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  entryDate: {
    color: '#ffb347',
    fontSize: 13,
    marginBottom: 4,
  },
  entryContent: {
    color: '#ccc',
    fontSize: 14,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});

export default JournalScreen;
