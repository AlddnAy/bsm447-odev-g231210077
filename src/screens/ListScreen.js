
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';

export default function ListScreen({ navigation }) {
  return (
    <View style={styles.container}>

      <Text style={styles.title}>Nobel Ödülleri</Text>

      <Text style={styles.subtitle}>
        Fizik Ödülü Sahipleri
      </Text>

      <TextInput
        style={styles.searchInput}
        placeholder="Ödül sahibi ara..."
        placeholderTextColor="#888"
      />

      <TouchableOpacity
        style={styles.card}
        onPress={() =>
          navigation.navigate('Detay', {
            name: 'Örnek ödül sahibi',
            year: '2025',
          })
        }
      >
        <Text style={styles.cardTitle}>
          Örnek ödül sahibi
        </Text>

        <Text style={styles.cardYear}>
          Fizik Ödülü - 2025
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F5F6FA',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#172554',
  },
  subtitle: {
    fontSize: 16,
    color: '#64748B',
    marginTop: 5,
    marginBottom: 20,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#172554',
  },
  cardYear: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 8,
  },
});
