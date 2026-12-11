import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image, Alert } from 'react-native';
import { colors } from '../lib/theme';
import { Listing } from '../types';
import { useApp } from '../context/AppContext';
import t from '../lib/i18n';

export default function LandingProductsScreen({ route, navigation }: any) {
  const { listings, title } = route.params as { listings: Listing[]; title?: string };
  const { language } = useApp();
  const tr = t[language];

  const handleProductPress = (listing: Listing) => {
    // Show product details without requiring login
    navigation.navigate('LandingProductDetail', { listing });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{title || 'Products'}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{listings.length}</Text>
        </View>
      </View>

      <ScrollView>
        <View style={styles.section}>
          {listings.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>📦</Text>
              <Text style={styles.emptyText}>{tr.noProductsAvailable}</Text>
            </View>
          ) : (
            listings.map(listing => (
              <TouchableOpacity
                key={listing.id}
                style={styles.card}
                onPress={() => handleProductPress(listing)}
              >
                <View style={styles.cardImage}>
                  {listing.imageUrl ? (
                    <Image source={{ uri: listing.imageUrl }} style={styles.image} />
                  ) : (
                    <Text style={styles.imageEmoji}>🌾</Text>
                  )}
                </View>
                <View style={styles.cardBody}>
                  <View style={styles.cardHeader}>
                    <Text style={styles.cardTitle}>{listing.cropName || 'N/A'}</Text>
                    <View style={[styles.statusBadge, listing.status === 'active' && styles.statusActive]}>
                      <Text style={styles.statusText}>{listing.status}</Text>
                    </View>
                  </View>
                  <View style={styles.cardRow}>
                    <Text style={styles.cardLabel}>{tr.quantity}:</Text>
                    <Text style={styles.cardValue}>{listing.quantity} {listing.unit}</Text>
                  </View>
                  <View style={styles.cardRow}>
                    <Text style={styles.cardLabel}>{tr.price}:</Text>
                    <Text style={styles.cardPrice}>{listing.pricePerUnit} ETB/{listing.unit}</Text>
                  </View>
                  {listing.location && (
                    <View style={styles.cardRow}>
                      <Text style={styles.cardLabel}>{tr.location}:</Text>
                      <Text style={styles.cardValue}>{listing.location}</Text>
                    </View>
                  )}
                  {listing.farmerName && listing.farmerId !== 'admin' && (
                    <View style={styles.cardRow}>
                      <Text style={styles.cardLabel}>{tr.seller}:</Text>
                      <Text style={styles.cardValue}>{listing.farmerName}</Text>
                    </View>
                  )}
                </View>
              </TouchableOpacity>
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
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: 160,
    backgroundColor: colors.muted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: { width: '100%', height: '100%', resizeMode: 'cover' },
  imageEmoji: { fontSize: 48 },
  cardBody: { padding: 16 },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: { fontSize: 18, fontWeight: '700', color: colors.foreground, flex: 1 },
  statusBadge: {
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: colors.muted,
  },
  statusActive: { backgroundColor: '#dcfce7' },
  statusText: { fontSize: 11, fontWeight: '600', color: colors.foreground },
  cardRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  cardLabel: { fontSize: 13, color: colors.mutedForeground },
  cardValue: { fontSize: 13, fontWeight: '600', color: colors.foreground },
  cardPrice: { fontSize: 14, fontWeight: '700', color: colors.primary },
  
  emptyState: { alignItems: 'center', padding: 48 },
  emptyIcon: { fontSize: 64, marginBottom: 16 },
  emptyText: { fontSize: 16, color: colors.mutedForeground },
});
