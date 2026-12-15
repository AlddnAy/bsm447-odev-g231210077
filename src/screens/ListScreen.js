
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

import {
  getLaureateName,
  getAwardYear,
  sortByAwardYear,
  sortByName,
} from '../utils/nobelUtils';

import { getNobelLaureates } from '../services/api';

export default function ListScreen({ navigation }) {

  const [laureates, setLaureates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Arama metnini tutan state
  const [search, setSearch] = useState('');

  const [sortDirection, setSortDirection] = useState('asc');

const [sortMode, setSortMode] = useState('year');

  async function loadLaureates() {
    try {
      setLoading(true);
      setError(null);

      const data = await getNobelLaureates();

      const sortedData = sortByAwardYear(data);

      setLaureates(sortedData);

    } catch (err) {
      setError(
        'Veriler alınamadı. İnternet bağlantınızı kontrol edin.'
      );

    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    // shortcut: ilk yükleme için senkron setState kabul; veri gelince render yeniden olur
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadLaureates();
  }, []);


  // Arama metnine göre listeyi filtreleme
// Arama metnine göre filtreleme
  const filteredLaureates = laureates.filter((item) => {

    const name = getLaureateName(item).toLowerCase();

    return name.includes(search.trim().toLowerCase());
  });

  // Seçilen sıralama türünü uygula
  const sortedLaureates =
    sortMode === 'year'
      ? sortByAwardYear(filteredLaureates)
      : sortByName(filteredLaureates, sortDirection);

  // Alfabetik sıralama yönünü değiştir
  function toggleSortDirection() {

    if (sortMode === 'year') {
      setSortMode('name');
      setSortDirection('asc');
      return;
    }

    setSortDirection((previous) =>
      previous === 'asc' ? 'desc' : 'asc'
    );
  }

  // Ödül yılına göre sıralamaya dön
  function handleYearSort() {
    setSortMode('year');
  }

  function renderItem({ item }) {

    const name = getLaureateName(item);

    const year = getAwardYear(item);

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

        <View style={styles.cardHeader}>

          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {name.charAt(0).toUpperCase()}
            </Text>
          </View>

          <View style={styles.cardInfo}>

            <Text style={styles.cardTitle}>
              {name}
            </Text>

            <Text style={styles.cardCategory}>
              Nobel Fizik Ödülü
            </Text>

          </View>

          <View style={styles.yearBadge}>
            <Text style={styles.yearText}>
              {year}
            </Text>
          </View>

        </View>

        <Text style={styles.detailText}>
          Detayları görüntüle →
        </Text>

      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Nobel Ödülleri
      </Text>

<Text style={styles.sourceText}>
  Veri kaynağı: Nobel Prize API
</Text>

      <View style={styles.searchContainer}>

        <TextInput
          style={styles.searchInput}
          placeholder="Ödül sahibi ara..."
          placeholderTextColor="#888"
          value={search}
          onChangeText={setSearch}
        />

        {search.length > 0 && (
          <TouchableOpacity
            onPress={() => setSearch('')}
            style={styles.clearButton}
          >
            <Text style={styles.clearText}>×</Text>
          </TouchableOpacity>
        )}

      </View>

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

        <>

<View style={styles.sortContainer}>

  <TouchableOpacity
    style={[
      styles.sortButton,
      sortMode === 'year' && styles.activeSortButton,
    ]}
    onPress={handleYearSort}
  >

    <Text
      style={[
        styles.sortButtonText,
        sortMode === 'year' && styles.activeSortText,
      ]}
    >
      Ödül Yılı
    </Text>

  </TouchableOpacity>

  <TouchableOpacity
    style={[
      styles.sortButton,
      sortMode === 'name' && styles.activeSortButton,
    ]}
    onPress={toggleSortDirection}
  >

    <Text
      style={[
        styles.sortButtonText,
        sortMode === 'name' && styles.activeSortText,
      ]}
    >
      {sortDirection === 'asc' ? 'A → Z' : 'Z → A'}
    </Text>

  </TouchableOpacity>

</View>

<Text style={styles.sortInfo}>
  Sıralama: {
    sortMode === 'year'
      ? 'Ödül yılına göre'
      : sortDirection === 'asc'
        ? 'A → Z'
        : 'Z → A'
  }
</Text>

<Text style={styles.resultCount}>
  {sortedLaureates.length} kayıt bulundu
</Text>

          <FlatList
              data={sortedLaureates}
            renderItem={renderItem}
            keyExtractor={(item) => String(item.id)}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>

                <Text style={styles.emptyTitle}>
                  Sonuç bulunamadı
                </Text>

                <Text style={styles.emptyText}>
                  Farklı bir isim ile tekrar arama yapabilirsiniz.
                </Text>

              </View>
            }
          />

        </>

      )}

    </View>
  );
}

const styles = StyleSheet.create({

  sourceText: {
  fontSize: 12,
  color: '#64748B',
  fontStyle: 'italic',
  marginBottom: 15,
},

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

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    marginBottom: 12,
  },

  searchInput: {
    flex: 1,
    padding: 12,
    fontSize: 16,
    color: '#172554',
  },

  clearButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
  },

  clearText: {
    fontSize: 24,
    color: '#64748B',
  },

  resultCount: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 15,
  },

  listContent: {
    flexGrow: 1,
    paddingBottom: 15,
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 12,
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#E8EDF7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  avatarText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#172554',
  },

  cardInfo: {
    flex: 1,
  },

  cardTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#172554',
  },

  cardCategory: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 5,
  },

  yearBadge: {
    backgroundColor: '#FFF4D6',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    marginLeft: 8,
  },

  yearText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#92700C',
  },

  detailText: {
    fontSize: 13,
    color: '#B8860B',
    marginTop: 15,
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

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#172554',
  },

  emptyText: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 10,
  },
  activeSortButton: {
  backgroundColor: '#172554',
  borderColor: '#172554',
},

sortButtonText: {
  fontSize: 14,
  fontWeight: 'bold',
  color: '#172554',
},

activeSortText: {
  color: '#FFFFFF',
},

sortInfo: {
  fontSize: 13,
  color: '#64748B',
  marginBottom: 8,
},

});
