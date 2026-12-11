import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useApp } from '../context/AppContext';
import { colors } from '../lib/theme';
import t from '../lib/i18n';
import LanguageSwitcher from '../components/LanguageSwitcher';

const menuItems = (tr: any) => [
  { id: 'search', title: tr.searchProducts, icon: '🔍', screen: 'Search', color: '#10b981' },
  { id: 'orders', title: tr.myOrders, icon: '🛒', screen: 'Orders', color: '#3b82f6' },
  { id: 'transport', title: tr.findTransport, icon: '🚚', screen: 'BuyerTransport', color: '#f59e0b' },
  { id: 'saved', title: tr.savedListings, icon: '❤️', screen: 'BuyerSaved', color: '#ef4444' },
];

export default function BuyerDashboardScreen({ navigation }: any) {
  const { currentUser, listings, orders, language } = useApp();
  const tr = t[language];

  const myOrders = orders.filter(o => o.buyerId === currentUser?.id) || [];
  const pendingOrders = myOrders.filter(o => o.status === 'pending').length;
  const completedOrders = myOrders.filter(o => o.status === 'completed').length;
  const newOrders = myOrders.filter(o => o.isNew).length;

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View style={styles.headerLeft}>
              <Text style={styles.headerTitle}>{tr.welcome}, {currentUser?.name || 'User'}!</Text>
              <Text style={styles.headerSub}>{tr.buyerDashboard}</Text>
            </View>
            <LanguageSwitcher />
          </View>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>📦</Text>
            <Text style={styles.statValue}>{listings.length || 0}</Text>
            <Text style={styles.statLabel}>{tr.availableProducts}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>🛒</Text>
            <Text style={styles.statValue}>{myOrders.length || 0}</Text>
            <Text style={styles.statLabel}>{tr.totalOrders}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>⏰</Text>
            <Text style={styles.statValue}>{pendingOrders || 0}</Text>
            <Text style={styles.statLabel}>{tr.pending}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>✅</Text>
            <Text style={styles.statValue}>{completedOrders || 0}</Text>
            <Text style={styles.statLabel}>{tr.completed}</Text>
          </View>
        </View>

        {/* Verification Status */}
        <View style={styles.section}>
          <View style={[styles.statusCard, currentUser?.verified ? styles.statusVerified : styles.statusPending]}>
            <Text style={styles.statusIcon}>{currentUser?.verified ? '✓' : '⏰'}</Text>
            <View style={styles.statusBody}>
              <Text style={styles.statusTitle}>
                {currentUser?.verified ? tr.verifiedBuyer : tr.verificationPending}
              </Text>
              <Text style={styles.statusSub}>
                {currentUser?.verified 
                  ? `${currentUser?.region || 'N/A'}`
                  : tr.accountUnderReview}
              </Text>
            </View>
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{tr.quickActions}</Text>
          <View style={styles.menuGrid}>
            {menuItems(tr).map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[styles.menuItem, { borderLeftColor: item.color }]}
                onPress={() => navigation.navigate(item.screen)}
              >
                <View style={styles.menuIconContainer}>
                  <Text style={styles.menuIcon}>{item.icon}</Text>
                </View>
                <View style={styles.menuContent}>
                  <Text style={styles.menuTitle}>{item.title}</Text>
                  {item.id === 'orders' && myOrders.length > 0 && (
                    <Text style={styles.menuBadge}>{myOrders.length} orders</Text>
                  )}
                  {item.id === 'orders' && newOrders > 0 && (
                    <View style={styles.newBadge}>
                      <Text style={styles.newBadgeText}>{newOrders} new</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.menuArrow}>›</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { padding: 16, paddingTop: 48, backgroundColor: colors.primary },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  headerLeft: { flex: 1 },
  headerTitle: { fontSize: 22, fontWeight: '800', color: '#fff' },
  headerSub: { fontSize: 13, color: '#dcfce7', marginTop: 4 },
  
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', padding: 12, gap: 8 },
  statCard: { width: '48%', backgroundColor: colors.card, borderRadius: 12, padding: 16, alignItems: 'center', borderWidth: 1, borderColor: colors.border },
  statIcon: { fontSize: 32, marginBottom: 8 },
  statValue: { fontSize: 24, fontWeight: '700', color: colors.foreground },
  statLabel: { fontSize: 11, color: colors.mutedForeground, marginTop: 4 },
  
  section: { padding: 16 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.foreground, marginBottom: 12 },
  
  statusCard: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    gap: 10,
    alignItems: 'center',
  },
  statusVerified: {
    backgroundColor: '#f0fdf4',
    borderColor: '#86efac',
  },
  statusPending: {
    backgroundColor: '#fef3c7',
    borderColor: '#fcd34d',
  },
  statusIcon: { fontSize: 24 },
  statusBody: { flex: 1 },
  statusTitle: { fontSize: 14, fontWeight: '700', color: colors.foreground },
  statusSub: { fontSize: 12, color: colors.mutedForeground, marginTop: 2 },
  
  menuGrid: { gap: 12 },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    borderLeftWidth: 4,
    gap: 12,
  },
  menuIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.muted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuIcon: { fontSize: 24 },
  menuContent: { flex: 1 },
  menuTitle: { fontSize: 16, fontWeight: '600', color: colors.foreground },
  menuBadge: { fontSize: 12, color: colors.mutedForeground, marginTop: 2 },
  menuArrow: { fontSize: 24, color: colors.mutedForeground },
  newBadge: {
    backgroundColor: '#ef4444',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  newBadgeText: { color: '#fff', fontSize: 11, fontWeight: '700' },
});
