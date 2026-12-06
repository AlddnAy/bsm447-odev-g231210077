
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

export default function DetailScreen({ route }) {

  const { name, year } = route.params;

  return (
    <View style={styles.container}>

      <View style={styles.card}>

        <Text style={styles.title}>{name}</Text>

        <Text style={styles.category}>
          Nobel Fizik Ödülü
        </Text>

        <Text style={styles.label}>Ödül yılı</Text>

        <Text style={styles.value}>{year}</Text>

        <Text style={styles.label}>Doğum tarihi</Text>

        <Text style={styles.value}>Henüz yüklenmedi</Text>

        <Text style={styles.label}>Doğduğu ülke</Text>

        <Text style={styles.value}>Henüz yüklenmedi</Text>

        <Text style={styles.label}>Ödül alma gerekçesi</Text>

        <Text style={styles.value}>Henüz yüklenmedi</Text>

        <TouchableOpacity
          style={styles.button}
          disabled={true}
        >
          <Text style={styles.buttonText}>Kaydet</Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F5F6FA',
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#172554',
  },
  category: {
    fontSize: 16,
    color: '#B8860B',
    marginTop: 8,
    marginBottom: 20,
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#334155',
    marginTop: 15,
  },
  value: {
    fontSize: 16,
    color: '#64748B',
    marginTop: 5,
  },
  button: {
    backgroundColor: '#94A3B8',
    borderRadius: 10,
    padding: 15,
    marginTop: 25,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
