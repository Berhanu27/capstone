import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image, Alert } from 'react-native';
import { colors } from '../lib/theme';
import { Listing } from '../types';
import { useApp } from '../context/AppContext';
import t from '../lib/i18n';

export default function LandingProductDetailScreen({ route, navigation }: any) {
  const { listing } = route.params as { listing: Listing };
  const { language } = useApp();
  const tr = t[language];

  const handleContactSeller = () => {
    Alert.alert(tr.loginRequired, tr.loginToContact, [
      { text: tr.cancel, style: 'cancel' },
      { text: tr.loginButton, onPress: () => navigation.navigate('Login') },
      { text: tr.registerButton, onPress: () => navigation.navigate('Register') },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{listing.cropName || 'Product'}</Text>
      </View>

      <ScrollView>
        {/* Product Image */}
        <View style={styles.imageContainer}>
          {listing.imageUrl ? (
            <Image source={{ uri: listing.imageUrl }} style={styles.image} />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Text style={styles.imageEmoji}>🌾</Text>
            </View>
          )}
        </View>

        {/* Product Info */}
        <View style={styles.section}>
          <View style={styles.priceRow}>
            <Text style={styles.price}>{listing.pricePerUnit} ETB/{listing.unit}</Text>
            <View style={[styles.statusBadge, listing.status === 'active' && styles.statusActive]}>
              <Text style={styles.statusText}>{listing.status}</Text>
            </View>
          </View>

          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>{tr.quantity}:</Text>
              <Text style={styles.infoValue}>{listing.quantity} {listing.unit}</Text>
            </View>
            {listing.location && (
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>{tr.location}:</Text>
                <Text style={styles.infoValue}>{listing.location}</Text>
              </View>
            )}
            {listing.farmerName && listing.farmerId !== 'admin' && (
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>{tr.seller}:</Text>
                <Text style={styles.infoValue}>{listing.farmerName}</Text>
              </View>
            )}
            {listing.farmerRegion && (
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>{tr.region}:</Text>
                <Text style={styles.infoValue}>{listing.farmerRegion}</Text>
              </View>
            )}
          </View>

          {listing.description && (
            <View style={styles.descriptionCard}>
              <Text style={styles.descriptionTitle}>Description</Text>
              <Text style={styles.descriptionText}>{listing.description}</Text>
            </View>
          )}

          {/* Contact Button */}
          {listing.farmerId !== 'admin' && (
            <TouchableOpacity style={styles.contactButton} onPress={handleContactSeller}>
              <Text style={styles.contactButtonText}>Contact Seller</Text>
            </TouchableOpacity>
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
  
  imageContainer: {
    width: '100%',
    height: 280,
    backgroundColor: colors.muted,
  },
  image: { width: '100%', height: '100%', resizeMode: 'cover' },
  imagePlaceholder: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.muted,
  },
  imageEmoji: { fontSize: 80 },
  
  section: { padding: 16 },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  price: { fontSize: 28, fontWeight: '800', color: colors.primary },
  statusBadge: {
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: colors.muted,
  },
  statusActive: { backgroundColor: '#dcfce7' },
  statusText: { fontSize: 12, fontWeight: '600', color: colors.foreground },
  
  infoCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  infoLabel: { fontSize: 14, color: colors.mutedForeground },
  infoValue: { fontSize: 14, fontWeight: '600', color: colors.foreground },
  
  descriptionCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 16,
  },
  descriptionTitle: { fontSize: 16, fontWeight: '700', color: colors.foreground, marginBottom: 8 },
  descriptionText: { fontSize: 14, color: colors.foreground, lineHeight: 20 },
  
  contactButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  contactButtonText: { fontSize: 16, fontWeight: '700', color: '#fff' },
});
