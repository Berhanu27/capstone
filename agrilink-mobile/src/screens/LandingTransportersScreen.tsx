import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image, Alert } from 'react-native';
import { colors } from '../lib/theme';
import { TransporterPublic } from '../types';
import { useApp } from '../context/AppContext';
import t from '../lib/i18n';

export default function LandingTransportersScreen({ route, navigation }: any) {
  const { transporters } = route.params as { transporters: TransporterPublic[] };
  const { language } = useApp();
  const tr = t[language];

  const handleTransporterPress = (transporter: TransporterPublic) => {
    // Show transporter details without requiring login
    navigation.navigate('LandingTransporterDetail', { transporter });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Available Transporters</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{transporters.length}</Text>
        </View>
      </View>

      <ScrollView>
        <View style={styles.section}>
          {transporters.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>🚚</Text>
              <Text style={styles.emptyText}>{tr.noTransportersAvailable}</Text>
            </View>
          ) : (
            transporters.map(transporter => (
              <TouchableOpacity
                key={transporter.id}
                style={styles.card}
                onPress={() => handleTransporterPress(transporter)}
              >
                <View style={styles.cardImage}>
                  {transporter.vehicleImageUrl ? (
                    <Image source={{ uri: transporter.vehicleImageUrl }} style={styles.image} />
                  ) : (
                    <Text style={styles.imageEmoji}>🚚</Text>
                  )}
                </View>
                <View style={styles.cardBody}>
                  <View style={styles.cardHeader}>
                    <Text style={styles.cardTitle}>{transporter.fullName}</Text>
                    <View style={styles.verifiedBadge}>
                      <Text style={styles.verifiedText}>✓ {tr.verified}</Text>
                    </View>
                  </View>
                  <View style={styles.cardRow}>
                    <Text style={styles.cardLabel}>{tr.phone}:</Text>
                    <Text style={styles.cardValue}>{transporter.phone}</Text>
                  </View>
                  {transporter.region && (
                    <View style={styles.cardRow}>
                      <Text style={styles.cardLabel}>{tr.region}:</Text>
                      <Text style={styles.cardValue}>{transporter.region}</Text>
                    </View>
                  )}
                  {transporter.vehicleType && (
                    <View style={styles.cardRow}>
                      <Text style={styles.cardLabel}>{tr.vehicle}:</Text>
                      <Text style={styles.cardValue}>{transporter.vehicleType}</Text>
                    </View>
                  )}
                  {transporter.vehicleCapacity && (
                    <View style={styles.cardRow}>
                      <Text style={styles.cardLabel}>{tr.capacity}:</Text>
                      <Text style={styles.cardPrice}>{transporter.vehicleCapacity}</Text>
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
  verifiedBadge: {
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: '#dcfce7',
  },
  verifiedText: { fontSize: 11, fontWeight: '600', color: '#166534' },
  cardRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  cardLabel: { fontSize: 13, color: colors.mutedForeground },
  cardValue: { fontSize: 13, fontWeight: '600', color: colors.foreground },
  cardPrice: { fontSize: 14, fontWeight: '700', color: colors.primary },
  
  emptyState: { alignItems: 'center', padding: 48 },
  emptyIcon: { fontSize: 64, marginBottom: 16 },
  emptyText: { fontSize: 16, color: colors.mutedForeground },
});
