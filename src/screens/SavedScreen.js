
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SavedScreen() {
  return (
    <View style={styles.container}>

      <Text style={styles.title}>Kaydedilenler</Text>

      <Text style={styles.subtitle}>
        Kaydettiğiniz Nobel ödülü sahipleri
      </Text>

      <View style={styles.emptyContainer}>

        <Text style={styles.icon}>☆</Text>

        <Text style={styles.emptyTitle}>
          Henüz kayıt yok
        </Text>

        <Text style={styles.emptyText}>
          Kaydettiğiniz ödül sahipleri burada görünecek.
        </Text>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
    padding: 20,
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
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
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
});
