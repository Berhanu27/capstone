import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useApp } from '../context/AppContext';
import { colors } from '../lib/theme';
import { formatDate } from '../lib/dateUtils';
import t from '../lib/i18n';

export default function FarmerPricesScreen({ navigation }: any) {
  const { marketPrices, language } = useApp();
  const tr = t[language];

  const formatPriceDate = (date: Date) => {
    // Check if this is a fallback date (year 2026 and very recent)
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    // If date is within last 24 hours and year is current, it might be a fallback
    if (diffDays === 0 && date.getFullYear() === now.getFullYear()) {
      return tr.updated + ': ' + tr.recentlyUpdated;
    }
    
    return formatDate(date);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← {tr.back}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{tr.marketPrices}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{marketPrices.length}</Text>
        </View>
      </View>

      <ScrollView>
        <View style={styles.section}>
          {marketPrices.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>📊</Text>
              <Text style={styles.emptyText}>{tr.noMarketPrices}</Text>
            </View>
          ) : (
            marketPrices.map((price, index) => (
              <View key={`${price.id}-${index}`} style={styles.card}>
                <View style={styles.cardHeader}>
                  <Text style={styles.cardTitle}>{price.cropName || 'N/A'}</Text>
                  <Text style={styles.cardPrice}>{price.averagePrice} ETB/{price.unit}</Text>
                </View>
                <View style={styles.cardBody}>
                  <View style={styles.cardRow}>
                    <Text style={styles.cardLabel}>{tr.region}:</Text>
                    <Text style={styles.cardValue}>{price.region || 'N/A'}</Text>
                  </View>
                  <View style={styles.cardRow}>
                    <Text style={styles.cardLabel}>{tr.market}:</Text>
                    <Text style={styles.cardValue}>{price.market || 'N/A'}</Text>
                  </View>
                  <View style={styles.cardRow}>
                    <Text style={styles.cardLabel}>{tr.updated}:</Text>
                    <Text style={styles.cardValue}>{formatPriceDate(price.updatedAt)}</Text>
                  </View>
                </View>
              </View>
            ))
          )}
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
  card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: { fontSize: 16, fontWeight: '700', color: colors.foreground, flex: 1 },
  cardPrice: { fontSize: 18, fontWeight: '800', color: colors.primary },
  
  cardBody: { gap: 8 },
  cardRow: { flexDirection: 'row', justifyContent: 'space-between' },
  cardLabel: { fontSize: 13, color: colors.mutedForeground },
  cardValue: { fontSize: 13, fontWeight: '600', color: colors.foreground },
  
  emptyState: {
    alignItems: 'center',
    padding: 48,
  },
  emptyIcon: { fontSize: 64, marginBottom: 16 },
  emptyText: { fontSize: 16, color: colors.mutedForeground },
});
