import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useApp } from '../context/AppContext';
import { colors } from '../lib/theme';
import t from '../lib/i18n';
import LanguageSwitcher from '../components/LanguageSwitcher';

const menuItems = (tr: any) => [
  { id: 'listings', title: tr.myListings, icon: '📦', screen: 'FarmerListings', color: '#10b981' },
  { id: 'orders', title: tr.purchaseOrders, icon: '🛒', screen: 'FarmerOrders', color: '#3b82f6' },
  { id: 'prices', title: tr.marketPrices, icon: '📊', screen: 'FarmerPrices', color: '#f59e0b' },
  { id: 'add', title: tr.addNewProduce, icon: '➕', screen: 'Add', color: '#8b5cf6' },
];

export default function FarmerDashboardScreen({ navigation }: any) {
  const { currentUser, listings, orders, language } = useApp();
  const tr = t[language];

  const myListings = listings.filter(l => l.farmerId === currentUser?.id);
  const activeListings = myListings.filter(l => l.status === 'active').length;
  const totalViews = myListings.reduce((sum, l) => sum + (l.views || 0), 0);
  const totalInquiries = myListings.reduce((sum, l) => sum + (l.inquiries || 0), 0);
  
  const myOrders = orders.filter(o => o.sellerId === currentUser?.id) || [];
  const pendingOrders = myOrders.filter(o => o.status === 'pending').length || 0;
  const newOrders = myOrders.filter(o => o.isNew).length || 0;

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View style={styles.headerLeft}>
              <Text style={styles.headerTitle}>{tr.welcome}, {currentUser?.name || 'User'}!</Text>
              <Text style={styles.headerSub}>{tr.farmerDashboard}</Text>
            </View>
            <LanguageSwitcher />
          </View>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>✅</Text>
            <Text style={styles.statValue}>{activeListings || 0}</Text>
            <Text style={styles.statLabel}>{tr.activeListings}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>👁️</Text>
            <Text style={styles.statValue}>{totalViews || 0}</Text>
            <Text style={styles.statLabel}>{tr.totalViews}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>⏰</Text>
            <Text style={styles.statValue}>{pendingOrders || 0}</Text>
            <Text style={styles.statLabel}>{tr.pendingOrders}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>💬</Text>
            <Text style={styles.statValue}>{totalInquiries || 0}</Text>
            <Text style={styles.statLabel}>{tr.inquiries}</Text>
          </View>
        </View>

        {/* Verification Status */}
        <View style={styles.section}>
          <View style={[styles.statusCard, currentUser?.verified ? styles.statusVerified : styles.statusPending]}>
            <Text style={styles.statusIcon}>{currentUser?.verified ? '✓' : '⏰'}</Text>
            <View style={styles.statusBody}>
              <Text style={styles.statusTitle}>
                {currentUser?.verified ? tr.verifiedFarmer : tr.verificationPending}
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
                disabled={!currentUser?.verified && item.id === 'add'}
              >
                <View style={styles.menuIconContainer}>
                  <Text style={styles.menuIcon}>{item.icon}</Text>
                </View>
                <View style={styles.menuContent}>
                  <Text style={styles.menuTitle}>{item.title}</Text>
                  {item.id === 'listings' && (
                    <Text style={styles.menuBadge}>{myListings.length} items</Text>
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
