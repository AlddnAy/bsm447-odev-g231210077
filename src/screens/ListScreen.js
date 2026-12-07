
import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
} from 'react-native';

import { getNobelLaureates } from '../services/api';

export default function ListScreen({ navigation }) {

  const [laureates, setLaureates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function loadLaureates() {
    try {
      setLoading(true);
      setError(null);

      const data = await getNobelLaureates();

      setLaureates(data);

    } catch (err) {
      setError('Veriler alınamadı. İnternet bağlantınızı kontrol edin.');

    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadLaureates();
  }, []);

  function renderItem({ item }) {

    const name =
      item.knownName?.en ||
      item.orgName?.en ||
      'Bilinmeyen ödül sahibi';

    const prize = item.nobelPrizes?.find(
      (prize) => prize.category?.en === 'Physics'
    );

    const year = prize?.awardYear || 'Bilinmiyor';

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() =>
          navigation.navigate('Detay', {
            name: name,
            year: year,
            laureate: item,
          })
        }
      >
        <Text style={styles.cardTitle}>{name}</Text>

        <Text style={styles.cardYear}>
          Fizik Ödülü - {year}
        </Text>

        <Text style={styles.detailText}>
          Detayları görüntüle →
        </Text>

      </TouchableOpacity>
    );
  }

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

      {loading ? (

        <View style={styles.center}>
          <ActivityIndicator
            size="large"
            color="#172554"
          />

          <Text style={styles.statusText}>
            Nobel ödülleri yükleniyor...
          </Text>
        </View>

      ) : error ? (

        <View style={styles.center}>

          <Text style={styles.errorText}>
            {error}
          </Text>

          <TouchableOpacity
            style={styles.retryButton}
            onPress={loadLaureates}
          >
            <Text style={styles.retryText}>
              Tekrar Dene
            </Text>
          </TouchableOpacity>

        </View>

      ) : (

        <FlatList
          data={laureates}
          renderItem={renderItem}
          keyExtractor={(item) => String(item.id)}
          showsVerticalScrollIndicator={false}
        />

      )}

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
    marginBottom: 12,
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

  detailText: {
    fontSize: 13,
    color: '#B8860B',
    marginTop: 12,
    fontWeight: 'bold',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  statusText: {
    fontSize: 16,
    color: '#64748B',
    marginTop: 15,
  },

  errorText: {
    color: '#DC2626',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 15,
  },

  retryButton: {
    backgroundColor: '#172554',
    padding: 12,
    borderRadius: 10,
  },

  retryText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
