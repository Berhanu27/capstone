import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useApp } from '../context/AppContext';
import { colors } from '../lib/theme';
import t from '../lib/i18n';

export default function BuyerSavedScreen({ navigation }: any) {
  const { language } = useApp();
  const tr = t[language];
  // Placeholder for saved listings functionality
  const savedListings: any[] = [];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← {tr.back}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{tr.savedListings}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{savedListings.length}</Text>
        </View>
      </View>

      <ScrollView>
        <View style={styles.section}>
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>❤️</Text>
            <Text style={styles.emptyText}>{tr.noSavedListings}</Text>
            <Text style={styles.emptySubtext}>
              {tr.saveYourFavorite}
            </Text>
            <TouchableOpacity 
              style={styles.emptyButton}
              onPress={() => navigation.navigate('Search')}
            >
              <Text style={styles.emptyButtonText}>{tr.browseProducts}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingTop: 48,
    backgroundColor: colors.card,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: 12,
  },
  backButton: { color: colors.primary, fontSize: 16, fontWeight: '600' },
  title: { fontSize: 20, fontWeight: '700', color: colors.foreground, flex: 1 },
  badge: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    minWidth: 28,
    alignItems: 'center',
  },
  badgeText: { fontSize: 12, fontWeight: '700', color: '#fff' },
  
  section: { padding: 16 },
  emptyState: {
    alignItems: 'center',
    padding: 48,
  },
  emptyIcon: { fontSize: 64, marginBottom: 16 },
  emptyText: { fontSize: 18, fontWeight: '600', color: colors.foreground, marginBottom: 8 },
  emptySubtext: { fontSize: 14, color: colors.mutedForeground, textAlign: 'center', marginBottom: 24 },
  emptyButton: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  emptyButtonText: { color: '#fff', fontSize: 14, fontWeight: '600' },
});
