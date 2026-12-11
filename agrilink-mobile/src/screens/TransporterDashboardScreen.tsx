import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Switch } from 'react-native';
import { useApp } from '../context/AppContext';
import { colors } from '../lib/theme';
import t from '../lib/i18n';
import LanguageSwitcher from '../components/LanguageSwitcher';

const menuItems = (tr: any) => [
  { id: 'requests', title: tr.deliveryRequests, icon: '📦', screen: 'TransporterRequests', color: '#10b981' },
  { id: 'history', title: tr.deliveryHistory, icon: '📋', screen: 'TransporterHistory', color: '#3b82f6' },
  { id: 'earnings', title: tr.earnings, icon: '💰', screen: 'TransporterEarnings', color: '#f59e0b' },
];

export default function TransporterDashboardScreen({ navigation }: any) {
  const { currentUser, deliveryRequests, updateTransporterAvailability, language } = useApp();
  const tr = t[language];
  const [isOnline, setIsOnline] = React.useState(currentUser?.available ?? true);

  const myRequests = deliveryRequests.filter(r => r.transporterId === currentUser?.id) || [];
  const pendingRequests = myRequests.filter(r => r.status === 'pending').length;
  const activeDeliveries = myRequests.filter(r => r.status === 'accepted' || r.status === 'in-transit').length;
  const completedDeliveries = myRequests.filter(r => r.status === 'delivered').length;

  const handleToggleAvailability = async (value: boolean) => {
    setIsOnline(value);
    const success = await updateTransporterAvailability(value);
    if (!success) {
      setIsOnline(!value);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View style={styles.headerLeft}>
              <Text style={styles.headerTitle}>{tr.welcome}, {currentUser?.name || 'User'}!</Text>
              <Text style={styles.headerSub}>🚚 {currentUser?.vehicleType || 'Vehicle'} • {currentUser?.vehicleCapacity || 'N/A'}</Text>
            </View>
            <LanguageSwitcher />
          </View>
        </View>

        {/* Availability Toggle */}
        <View style={styles.availabilityCard}>
          <View style={styles.availabilityLeft}>
            <Text style={styles.availabilityTitle}>
              {isOnline ? '🟢 Available' : '🔴 Offline'}
            </Text>
            <Text style={styles.availabilitySub}>
              {isOnline ? 'Accepting delivery requests' : 'Not accepting requests'}
            </Text>
          </View>
          <Switch
            value={isOnline}
            onValueChange={handleToggleAvailability}
            trackColor={{ false: '#d1d5db', true: '#86efac' }}
            thumbColor={isOnline ? colors.primary : '#f3f4f6'}
          />
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>⏰</Text>
            <Text style={styles.statValue}>{pendingRequests || 0}</Text>
            <Text style={styles.statLabel}>{tr.pendingRequests}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>🚚</Text>
            <Text style={styles.statValue}>{activeDeliveries || 0}</Text>
            <Text style={styles.statLabel}>{tr.activeDeliveries}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>✅</Text>
            <Text style={styles.statValue}>{completedDeliveries || 0}</Text>
            <Text style={styles.statLabel}>{tr.completed}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>📦</Text>
            <Text style={styles.statValue}>{myRequests.length || 0}</Text>
            <Text style={styles.statLabel}>{tr.totalRequests}</Text>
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
                  {item.id === 'requests' && pendingRequests > 0 && (
                    <View style={styles.newBadge}>
                      <Text style={styles.newBadgeText}>{pendingRequests} new</Text>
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
  
  availabilityCard: {
    margin: 16,
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  availabilityLeft: { flex: 1 },
  availabilityTitle: { fontSize: 18, fontWeight: '700', color: colors.foreground },
  availabilitySub: { fontSize: 13, color: colors.mutedForeground, marginTop: 2 },
  
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', padding: 12, gap: 8 },
  statCard: { width: '48%', backgroundColor: colors.card, borderRadius: 12, padding: 16, alignItems: 'center', borderWidth: 1, borderColor: colors.border },
  statIcon: { fontSize: 32, marginBottom: 8 },
  statValue: { fontSize: 24, fontWeight: '700', color: colors.foreground },
  statLabel: { fontSize: 11, color: colors.mutedForeground, marginTop: 4 },
  
  section: { padding: 16 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.foreground, marginBottom: 12 },
  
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
