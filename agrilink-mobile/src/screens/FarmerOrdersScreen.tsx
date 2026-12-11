import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useApp } from '../context/AppContext';
import { colors } from '../lib/theme';
import { formatDate } from '../lib/dateUtils';
import t from '../lib/i18n';

export default function FarmerOrdersScreen({ navigation }: any) {
  const { currentUser, orders, language } = useApp();
  const tr = t[language];

  const myOrders = orders.filter(o => o.sellerId === currentUser?.id) || [];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return '#fbbf24';
      case 'accepted': return '#10b981';
      case 'rejected': return '#ef4444';
      case 'completed': return '#3b82f6';
      default: return colors.muted;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← {tr.back}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{tr.purchaseOrders}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{myOrders.length}</Text>
        </View>
      </View>

      <ScrollView>
        <View style={styles.section}>
          {myOrders.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>🛒</Text>
              <Text style={styles.emptyText}>{tr.noOrdersYet}</Text>
            </View>
          ) : (
            myOrders.map(order => (
              <TouchableOpacity
                key={order.id}
                style={styles.card}
                onPress={() => navigation.navigate('OrderDetail', { order })}
              >
                <View style={styles.cardHeader}>
                  <View style={styles.cardLeft}>
                    <Text style={styles.cardTitle}>{order.cropName || 'Product'}</Text>
                    {order.isNew && (
                      <View style={styles.newBadge}>
                        <Text style={styles.newBadgeText}>NEW</Text>
                      </View>
                    )}
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: getStatusColor(order.status) }]}>
                    <Text style={styles.statusText}>{order.status}</Text>
                  </View>
                </View>

                <View style={styles.cardBody}>
                  <View style={styles.cardRow}>
                    <Text style={styles.cardLabel}>{tr.buyer}:</Text>
                    <Text style={styles.cardValue}>{order.buyerName || 'N/A'}</Text>
                  </View>
                  <View style={styles.cardRow}>
                    <Text style={styles.cardLabel}>{tr.quantity}:</Text>
                    <Text style={styles.cardValue}>{order.requestedQuantity} {order.unit}</Text>
                  </View>
                  {order.offeredPrice && (
                    <View style={styles.cardRow}>
                      <Text style={styles.cardLabel}>{tr.offer}:</Text>
                      <Text style={styles.cardPrice}>{order.offeredPrice} ETB</Text>
                    </View>
                  )}
                  <View style={styles.cardRow}>
                    <Text style={styles.cardLabel}>{tr.date}:</Text>
                    <Text style={styles.cardValue}>{formatDate(order.createdAt)}</Text>
                  </View>
                  {order.unreadCount > 0 && (
                    <View style={styles.unreadBadge}>
                      <Text style={styles.unreadText}>{order.unreadCount} {tr.unreadMessages}</Text>
                    </View>
                  )}
                </View>

                <Text style={styles.cardArrow}>›</Text>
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
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
    position: 'relative',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardLeft: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: colors.foreground },
  newBadge: {
    backgroundColor: '#ef4444',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  newBadgeText: { color: '#fff', fontSize: 10, fontWeight: '700' },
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
  
  unreadBadge: {
    backgroundColor: '#dbeafe',
    borderRadius: 8,
    padding: 8,
    marginTop: 4,
  },
  unreadText: { fontSize: 12, fontWeight: '600', color: '#1e40af' },
  
  cardArrow: {
    position: 'absolute',
    right: 16,
    top: '50%',
    fontSize: 24,
    color: colors.mutedForeground,
  },
  
  emptyState: {
    alignItems: 'center',
    padding: 48,
  },
  emptyIcon: { fontSize: 64, marginBottom: 16 },
  emptyText: { fontSize: 16, color: colors.mutedForeground },
});
