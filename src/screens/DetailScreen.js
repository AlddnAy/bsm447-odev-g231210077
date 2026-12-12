
import React from 'react';
import { useSaved } from '../context/SavedContext';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';

import {
  getPhysicsPrize,
  calculateAwardAge,
} from '../utils/nobelUtils';

export default function DetailScreen({ route }) {

  // Liste ekranından gönderilen bilgiler
  const { name, year, laureate } = route.params;


  const {
    isSaved,
    addLaureate,
    removeLaureate,
    isLoading,
    isSaving,
    storageError,
    loadSavedLaureates,
  } = useSaved();

  const saved = isSaved(laureate?.id);


  const prize = getPhysicsPrize(laureate);

  // API üzerinden gelen detay bilgileri
  const awardAge = calculateAwardAge(
    laureate?.birth?.date,
    year
  );

  const birthCountry =
    laureate?.birth?.place?.country?.en ||
    'Bilgi bulunamadı';

  const motivation =
    prize?.motivation?.en ||
    'Ödül gerekçesi bulunamadı.';

  const wikipedia = laureate?.wikipedia?.english;

  const wikipediaUrl =
    typeof wikipedia === 'string'
      ? wikipedia
      : wikipedia?.href;

  // Wikipedia sayfasını açma
  async function openWikipedia() {
    if (!wikipediaUrl) {
      Alert.alert(
        'Bilgi',
        'Wikipedia bağlantısı bulunamadı.'
      );
      return;
    }


  async function handleSave() {

    if (!laureate?.id) {

      Alert.alert(
        'Hata',
        'Ödül sahibi bilgisi bulunamadı.'
      );

      return;
    }

    let success;

    if (saved) {

      success = await removeLaureate(laureate.id);

    } else {

      success = await addLaureate(laureate);
    }

    if (!success) {

      Alert.alert(
        'Hata',
        'Kayıt işlemi tamamlanamadı.'
      );
    }
  }


    try {
      await Linking.openURL(wikipediaUrl);
    } catch (error) {
      Alert.alert(
        'Hata',
        'Wikipedia sayfası açılamadı.'
      );
    }
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >

      {/* Ödül sahibi başlık kartı */}

      <View style={styles.profileCard}>

        <View style={styles.avatar}>

          <Text style={styles.avatarText}>
            {name.charAt(0).toUpperCase()}
          </Text>

        </View>

        <Text style={styles.title}>
          {name}
        </Text>

        <Text style={styles.category}>
          Nobel Fizik Ödülü
        </Text>

        <View style={styles.yearBadge}>

          <Text style={styles.yearText}>
            {year}
          </Text>

        </View>

      </View>

      {/* Kişisel bilgiler */}

      <View style={styles.card}>

        <Text style={styles.sectionTitle}>
          Kişisel Bilgiler
        </Text>

        <Text style={styles.label}>
          Doğum Tarihi
        </Text>

        <Text style={styles.value}>
          {birthDate}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.label}>
          Doğduğu Ülke
        </Text>

        <Text style={styles.value}>
          {birthCountry}
        </Text>

      </View>

      {/* Nobel ödülü bilgileri */}

      <View style={styles.card}>

        <Text style={styles.sectionTitle}>
          Nobel Ödülü Bilgileri
        </Text>

        <Text style={styles.label}>
          Ödül Kategorisi
        </Text>

        <Text style={styles.value}>
          Fizik
        </Text>

        <View style={styles.divider} />

        <Text style={styles.label}>
          Ödül Yılı
        </Text>

        <View style={styles.divider} />

    <Text style={styles.label}>
      Ödül Yılındaki Yaşı
    </Text>

    <View style={styles.ageContainer}>

      <Text style={styles.ageText}>

        {awardAge !== null
          ? `${awardAge} yaş`
          : 'Hesaplanamadı'}

      </Text>

      <Text style={styles.ageDescription}>

        {awardAge !== null
          ? `Ödülü ${awardAge} yaşında aldı`
          : 'Doğum tarihi veya ödül yılı eksik.'}

      </Text>

    </View>

        <Text style={styles.value}>
          {year}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.label}>
          Ödül Alma Gerekçesi
        </Text>

        <Text style={styles.motivation}>
          {motivation}
        </Text>

      </View>

      {/* Wikipedia bağlantısı */}


  {storageError ? (

    <TouchableOpacity
      style={styles.saveButton}
      onPress={loadSavedLaureates}
      disabled={isLoading}
    >
      <Text style={styles.saveButtonText}>
        Kayıtlar yüklenemedi - Tekrar Dene
      </Text>
    </TouchableOpacity>

  ) : (

    <TouchableOpacity
      style={[
        styles.saveButton,
        saved && styles.removeButton,
        (isLoading || isSaving) && styles.disabledButton,
      ]}
      onPress={handleSave}
      disabled={isLoading || isSaving}
    >

      <Text style={styles.saveButtonText}>

        {isLoading
          ? 'Kayıtlar yükleniyor...'
          : isSaving
            ? 'İşlem yapılıyor...'
            : saved
              ? 'Kaydedilenlerden Çıkar'
              : 'Kaydet'}

      </Text>

    </TouchableOpacity>

)}


      {/* Kaydet butonu sonraki committe
          aktif hale getirilecek */}

      <TouchableOpacity
        style={styles.saveButton}
        disabled={true}
      >

        <Text style={styles.saveButtonText}>
          Kaydet
        </Text>

      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },

  content: {
    padding: 20,
    paddingBottom: 35,
  },

  profileCard: {
    backgroundColor: '#172554',
    borderRadius: 16,
    padding: 25,
    alignItems: 'center',
    marginBottom: 18,
  },

  avatar: {
    width: 85,
    height: 85,
    borderRadius: 42.5,
    backgroundColor: '#E8EDF7',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },

  avatarText: {
    fontSize: 38,
    fontWeight: 'bold',
    color: '#172554',
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },

  category: {
    fontSize: 16,
    color: '#CBD5E1',
    marginTop: 8,
  },

  yearBadge: {
    backgroundColor: '#FFF4D6',
    borderRadius: 8,
    paddingVertical: 7,
    paddingHorizontal: 18,
    marginTop: 15,
  },

  yearText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#92700C',
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 15,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#172554',
    marginBottom: 18,
  },

  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#334155',
    marginBottom: 6,
  },

  value: {
    fontSize: 16,
    color: '#64748B',
  },

  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 15,
  },

  motivation: {
    fontSize: 15,
    lineHeight: 24,
    color: '#475569',
  },

  wikipediaButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#172554',
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
  },

  wikipediaText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#172554',
    textAlign: 'center',
  },

  noLinkText: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 15,
  },

  saveButton: {
    backgroundColor: '#94A3B8',
    borderRadius: 10,
    padding: 16,
  },

  saveButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  
  ageContainer: {
    backgroundColor: '#FFF4D6',
    borderRadius: 10,
    padding: 15,
    marginTop: 5,
  },

  ageText: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#92700C',
  },

  ageDescription: {
    fontSize: 14,
    color: '#92700C',
    marginTop: 5,
  },
  
});
