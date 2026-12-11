import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';

import { useSaved } from '../context/SavedContext';

export default function SavedScreen({ navigation }) {

  const {
    savedLaureates,
    removeLaureate,
    isLoading,
    isSaving,
    storageError,
    loadSavedLaureates,
  } = useSaved();

  // Ödül sahibinin adını al
  function getLaureateName(item) {
    return (
      item.knownName?.en ||
      item.orgName?.en ||
      'Bilinmeyen ödül sahibi'
    );
  }

  // Kaydedilenlerden çıkarma işlemi
  async function handleRemove(id) {

    const success = await removeLaureate(id);

    if (!success) {
      Alert.alert(
        'Hata',
        'Kayıt silinemedi.'
      );
    }
  }

  // Her kayıt için gösterilecek kart
  function renderItem({ item }) {

    const name = getLaureateName(item);

    const prize = item.nobelPrizes?.find(
      (prize) => prize.category?.en === 'Physics'
    );

    const year = prize?.awardYear || 'Bilinmiyor';

    return (

      <View style={styles.card}>

        <TouchableOpacity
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

        <View style={styles.divider} />

        <TouchableOpacity
          style={[
            styles.removeButton,
            isSaving && styles.disabledButton,
          ]}
          onPress={() => handleRemove(item.id)}
          disabled={isSaving}
        >

          <Text style={styles.removeText}>
            {isSaving
              ? 'İşlem yapılıyor...'
              : 'Kaydedilenlerden Çıkar'}
          </Text>

        </TouchableOpacity>

      </View>
    );
  }

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Kaydedilenler
      </Text>

      <Text style={styles.subtitle}>
        Kaydettiğiniz Nobel ödülü sahipleri
      </Text>

      {isLoading ? (

        <View style={styles.center}>

          <ActivityIndicator
            size="large"
            color="#172554"
          />

          <Text style={styles.statusText}>
            Kayıtlar yükleniyor...
          </Text>

        </View>

      ) : storageError ? (

        <View style={styles.center}>

          <Text style={styles.errorText}>
            {storageError}
          </Text>

          <TouchableOpacity
            style={styles.retryButton}
            onPress={loadSavedLaureates}
          >

            <Text style={styles.retryText}>
              Tekrar Dene
            </Text>

          </TouchableOpacity>

        </View>

      ) : (

        <>

          <View style={styles.countContainer}>

            <Text style={styles.countText}>
              {savedLaureates.length} kayıtlı ödül sahibi
            </Text>

          </View>

          <FlatList
            data={savedLaureates}
            renderItem={renderItem}
            keyExtractor={(item) => String(item.id)}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}

            ListEmptyComponent={

              <View style={styles.emptyContainer}>

                <Text style={styles.emptyIcon}>
                  ☆
                </Text>

                <Text style={styles.emptyTitle}>
                  Henüz kayıt yok
                </Text>

                <Text style={styles.emptyText}>
                  Kaydettiğiniz ödül sahipleri
                  burada görünecek.
                </Text>

                <TouchableOpacity
                  style={styles.browseButton}
                  onPress={() =>
                    navigation.navigate('Liste')
                  }
                >

                  <Text style={styles.browseText}>
                    Ödül Sahiplerini Keşfet
                  </Text>

                </TouchableOpacity>

              </View>
            }
          />

        </>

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

  countContainer: {
    backgroundColor: '#E8EDF7',
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
  },

  countText: {
    color: '#172554',
    fontSize: 14,
    fontWeight: 'bold',
  },

  listContent: {
    flexGrow: 1,
    paddingBottom: 15,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 16,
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
    alignItems: 'center',
    justifyContent: 'center',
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
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginLeft: 8,
  },

  yearText: {
    color: '#92700C',
    fontSize: 13,
    fontWeight: 'bold',
  },

  detailText: {
    color: '#B8860B',
    fontSize: 13,
    fontWeight: 'bold',
    marginTop: 15,
  },

  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 15,
  },

  removeButton: {
    backgroundColor: '#FEE2E2',
    borderRadius: 8,
    padding: 12,
  },

  removeText: {
    color: '#DC2626',
    fontWeight: 'bold',
    fontSize: 14,
    textAlign: 'center',
  },

  disabledButton: {
    opacity: 0.5,
  },

  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  statusText: {
    color: '#64748B',
    fontSize: 16,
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
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  emptyIcon: {
    fontSize: 65,
    color: '#B8860B',
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#172554',
    marginTop: 15,
  },

  emptyText: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 10,
  },

  browseButton: {
    backgroundColor: '#172554',
    padding: 14,
    borderRadius: 10,
    marginTop: 20,
  },

  browseText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },

});