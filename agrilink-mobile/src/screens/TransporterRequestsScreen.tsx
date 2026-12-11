import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useApp } from '../context/AppContext';
import { colors } from '../lib/theme';
import { formatDate } from '../lib/dateUtils';
import t from '../lib/i18n';

export default function TransporterRequestsScreen({ navigation }: any) {
  const { currentUser, deliveryRequests, language } = useApp();
  const tr = t[language];

  const myRequests = deliveryRequests.filter(r => r.transporterId === currentUser?.id) || [];
  const pendingRequests = myRequests.filter(r => r.status === 'pending');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return '#fbbf24';
      case 'accepted': return '#10b981';
      case 'in-transit': return '#3b82f6';
      case 'delivered': return '#8b5cf6';
      case 'rejected': return '#ef4444';
      default: return colors.muted;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← {tr.back}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{tr.deliveryRequests}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{pendingRequests.length}</Text>
        </View>
      </View>

      <ScrollView>
        <View style={styles.section}>
          {myRequests.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>📦</Text>
              <Text style={styles.emptyText}>{tr.noDeliveryRequests}</Text>
            </View>
          ) : (
            myRequests.map(request => (
              <View key={request.id} style={styles.card}>
                <View style={styles.cardHeader}>
                  <Text style={styles.cardTitle}>{request.cargoType || tr.cargo}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: getStatusColor(request.status) }]}>
                    <Text style={styles.statusText}>{request.status}</Text>
                  </View>
                </View>

                <View style={styles.cardBody}>
                  <View style={styles.cardRow}>
                    <Text style={styles.cardLabel}>{tr.from}:</Text>
                    <Text style={styles.cardValue}>{request.pickupLocation || 'N/A'}</Text>
                  </View>
                  <View style={styles.cardRow}>
                    <Text style={styles.cardLabel}>{tr.to}:</Text>
                    <Text style={styles.cardValue}>{request.destination || 'N/A'}</Text>
                  </View>
                  {request.weightValue && (
                    <View style={styles.cardRow}>
                      <Text style={styles.cardLabel}>{tr.weight}:</Text>
                      <Text style={styles.cardValue}>{request.weightValue} {request.weightUnit}</Text>
                    </View>
                  )}
                  {request.priceOffer && (
                    <View style={styles.cardRow}>
                      <Text style={styles.cardLabel}>{tr.offer}:</Text>
                      <Text style={styles.cardPrice}>{request.priceOffer} ETB</Text>
                    </View>
                  )}
                  <View style={styles.cardRow}>
                    <Text style={styles.cardLabel}>{tr.date}:</Text>
                    <Text style={styles.cardValue}>{formatDate(request.createdAt)}</Text>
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
  statusBadge: {
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  statusText: { fontSize: 11, fontWeight: '700', color: '#fff' },
  
  cardBody: { gap: 8 },
  cardRow: { flexDirection: 'row', justifyContent: 'space-between' },
  cardLabel: { fontSize: 13, color: colors.mutedForeground },
  cardValue: { fontSize: 13, fontWeight: '600', color: colors.foreground },
  cardPrice: { fontSize: 13, fontWeight: '700', color: colors.primary },
  
  emptyState: {
    alignItems: 'center',
    padding: 48,
  },
  emptyIcon: { fontSize: 64, marginBottom: 16 },
  emptyText: { fontSize: 16, color: colors.mutedForeground },
});
