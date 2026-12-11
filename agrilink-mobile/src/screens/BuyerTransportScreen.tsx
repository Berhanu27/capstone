import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useApp } from '../context/AppContext';
import { colors } from '../lib/theme';
import t from '../lib/i18n';

export default function BuyerTransportScreen({ navigation }: any) {
  const { transporters, language } = useApp();
  const tr = t[language];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← {tr.back}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{tr.findTransport}</Text>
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
              <View key={transporter.id} style={styles.card}>
                <View style={styles.cardHeader}>
                  <View style={styles.cardLeft}>
                    {transporter.vehicleImageUrl ? (
                      <Image 
                        source={{ uri: transporter.vehicleImageUrl }} 
                        style={styles.vehicleImage}
                      />
                    ) : (
                      <View style={styles.vehiclePlaceholder}>
                        <Text style={styles.vehicleIcon}>🚚</Text>
                      </View>
                    )}
                    <View style={styles.cardInfo}>
                      <Text style={styles.cardTitle}>{transporter.fullName || 'N/A'}</Text>
                      <Text style={styles.cardSub}>{transporter.vehicleType || 'Vehicle'}</Text>
                    </View>
                  </View>
                </View>

                <View style={styles.cardBody}>
                  <View style={styles.cardRow}>
                    <Text style={styles.cardLabel}>📞 {tr.phone}:</Text>
                    <Text style={styles.cardValue}>{transporter.phone || 'N/A'}</Text>
                  </View>
                  <View style={styles.cardRow}>
                    <Text style={styles.cardLabel}>📍 {tr.region}:</Text>
                    <Text style={styles.cardValue}>{transporter.region || 'N/A'}</Text>
                  </View>
                  <View style={styles.cardRow}>
                    <Text style={styles.cardLabel}>⚖️ {tr.capacity}:</Text>
                    <Text style={styles.cardValue}>{transporter.vehicleCapacity || 'N/A'}</Text>
                  </View>
                </View>

                <TouchableOpacity 
                  style={styles.requestButton}
                  onPress={() => navigation.navigate('Delivery')}
                >
                  <Text style={styles.requestButtonText}>{tr.requestDelivery}</Text>
                </TouchableOpacity>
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
  cardLeft: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
  vehicleImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: colors.muted,
  },
  vehiclePlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: colors.muted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vehicleIcon: { fontSize: 28 },
  cardInfo: { flex: 1 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: colors.foreground },
  cardSub: { fontSize: 13, color: colors.mutedForeground, marginTop: 2 },
  
  cardBody: { gap: 8, marginBottom: 12 },
  cardRow: { flexDirection: 'row', justifyContent: 'space-between' },
  cardLabel: { fontSize: 13, color: colors.mutedForeground },
  cardValue: { fontSize: 13, fontWeight: '600', color: colors.foreground },
  
  requestButton: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  requestButtonText: { color: '#fff', fontSize: 14, fontWeight: '600' },
  
  emptyState: {
    alignItems: 'center',
    padding: 48,
  },
  emptyIcon: { fontSize: 64, marginBottom: 16 },
  emptyText: { fontSize: 16, color: colors.mutedForeground },
});
