// src/screens/HomeScreen.js
import React, { useContext, useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import ZodiacDropdown from '../components/ZodiacDropdown';
import { AppContext } from '../context/AppContext';
import { getHoroscope } from '../services/horoscopeService';

const HomeScreen = ({ navigation }) => {
  const { selectedSign } = useContext(AppContext);
  const [horoscope, setHoroscope] = useState('');

  useEffect(() => {
    (async () => {
      const data = await getHoroscope(selectedSign);
      setHoroscope(data);
    })();
  }, [selectedSign]);

  const today = new Date().toDateString();

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.date}>{today}</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Zodiac Sign</Text>
        <ZodiacDropdown />
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Today's Horoscope</Text>
        <Text style={styles.horoscope}>{horoscope}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Journal')}>
        <Text style={styles.buttonText}>📝 Go To Journals</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1e1e2f',
    flex: 1,
    padding: 20,
  },
  date: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
    marginVertical: 10,
  },
  card: {
    backgroundColor: '#2c2c3e',
    borderRadius: 12,
    padding: 16,
    marginVertical: 12,
    elevation: 5,
  },
  label: {
    color: '#ffb347',
    fontSize: 16,
    marginBottom: 8,
    fontWeight: 'bold',
  },
  horoscope: {
    color: '#fff',
    fontSize: 15,
    lineHeight: 22,
  },
  button: {
    backgroundColor: '#ffb347',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
  },
  buttonText: {
    color: '#1e1e2f',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default HomeScreen;
