import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image, Dimensions, Alert } from 'react-native';
import { colors } from '../lib/theme';
import { useApp } from '../context/AppContext';
import t from '../lib/i18n';
import LanguageSwitcher from '../components/LanguageSwitcher';

const { width } = Dimensions.get('window');
const HERO_HEIGHT = width * 0.56; // Reduced a bit more from 0.67

export default function LandingScreen({ navigation }: any) {
  const { listings, transporters } = useApp();
  const { language } = useApp();
  const tr = t[language];

  const adminListings = listings.filter(l => l.farmerId === 'admin');
  const farmerListings = listings.filter(l => l.farmerId !== 'admin');

  const stats = {
    totalListings: listings.length,
    adminProducts: adminListings.length,
    farmerProducts: farmerListings.length,
    transporters: transporters.length,
  };

  const menuItems = [
    { id: 'admin', title: tr.adminProducts, subtitle: tr.adminSubtitle, icon: '📢', count: stats.adminProducts, screen: 'LandingAdminProducts', color: '#10b981' },
    { id: 'featured', title: tr.featuredProduce, subtitle: tr.featuredSubtitle, icon: '🌾', count: stats.farmerProducts, screen: 'LandingFeaturedProducts', color: '#3b82f6' },
    { id: 'transporters', title: tr.availableTransporters, subtitle: tr.transportersSubtitle, icon: '🚚', count: stats.transporters, screen: 'LandingTransporters', color: '#f59e0b' },
    { id: 'how', title: tr.howItWorks, subtitle: 'Learn how AgriLink works', icon: '💡', screen: 'LandingHowItWorks', color: '#8b5cf6' },
  ];

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View style={styles.heroContainer}>
          <Image source={require('../../assets/hero.png')} style={styles.heroImage} resizeMode="cover" />
          <View style={styles.heroOverlay}>
            <View style={styles.heroContent}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{tr.badge}</Text>
              </View>
              <Text style={styles.heroTitle}>🌱 AgriLink Ethiopia</Text>
              <Text style={styles.heroSubtitle}>{tr.heroSubtitle}</Text>
            </View>
          </View>
          <View style={styles.languageSwitcherContainer}>
            <LanguageSwitcher />
          </View>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>📦</Text>
            <Text style={styles.statValue}>{stats.totalListings || 0}</Text>
            <Text style={styles.statLabel}>{tr.totalListings}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>📢</Text>
            <Text style={styles.statValue}>{stats.adminProducts || 0}</Text>
            <Text style={styles.statLabel}>{tr.adminProducts}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>🌾</Text>
            <Text style={styles.statValue}>{stats.farmerProducts || 0}</Text>
            <Text style={styles.statLabel}>{tr.farmerProducts}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>🚚</Text>
            <Text style={styles.statValue}>{stats.transporters || 0}</Text>
            <Text style={styles.statLabel}>{tr.transporters}</Text>
          </View>
        </View>

        {/* Trust Badge */}
        <View style={styles.section}>
          <View style={styles.trustBadge}>
            <Text style={styles.trustIcon}>🛡️</Text>
            <View style={styles.trustBody}>
              <Text style={styles.trustTitle}>{tr.secureMarketplace}</Text>
              <Text style={styles.trustSub}>{tr.secureSubtitle}</Text>
            </View>
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Explore</Text>
          <View style={styles.menuGrid}>
            {menuItems.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[styles.menuItem, { borderLeftColor: item.color }]}
                onPress={() => {
                  // Navigate to detail screens showing actual data
                  if (item.id === 'admin') {
                    navigation.navigate(item.screen, { listings: adminListings });
                  } else if (item.id === 'featured') {
                    navigation.navigate(item.screen, { listings: farmerListings });
                  } else if (item.id === 'transporters') {
                    navigation.navigate(item.screen, { transporters });
                  } else if (item.id === 'how') {
                    navigation.navigate(item.screen);
                  }
                }}
              >
                <View style={styles.menuIconContainer}>
                  <Text style={styles.menuIcon}>{item.icon}</Text>
                </View>
                <View style={styles.menuContent}>
                  <Text style={styles.menuTitle}>{item.title}</Text>
                  <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                </View>
                {item.count > 0 && (
                  <View style={styles.menuBadge}>
                    <Text style={styles.menuBadgeText}>{item.count}</Text>
                  </View>
                )}
                <Text style={styles.menuArrow}>›</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Get Started Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{tr.continueAs}</Text>
          <View style={styles.rolesGrid}>
            <TouchableOpacity style={styles.roleCard} onPress={() => navigation.navigate('Register')}>
              <Text style={styles.roleIcon}>🌾</Text>
              <Text style={styles.roleTitle}>{tr.farmer}</Text>
              <Text style={styles.roleDesc}>{tr.farmerDesc}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.roleCard} onPress={() => navigation.navigate('Register')}>
              <Text style={styles.roleIcon}>🛒</Text>
              <Text style={styles.roleTitle}>{tr.buyer}</Text>
              <Text style={styles.roleDesc}>{tr.buyerDesc}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.roleCard} onPress={() => navigation.navigate('Register')}>
              <Text style={styles.roleIcon}>🚚</Text>
              <Text style={styles.roleTitle}>{tr.transporter}</Text>
              <Text style={styles.roleDesc}>{tr.transporterDesc}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.roleCard} onPress={() => navigation.navigate('Register')}>
              <Text style={styles.roleIcon}>🤝</Text>
              <Text style={styles.roleTitle}>{tr.cooperative}</Text>
              <Text style={styles.roleDesc}>{tr.cooperativeDesc}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* CTA Buttons */}
        <View style={styles.ctaSection}>
          <TouchableOpacity style={styles.btnPrimary} onPress={() => navigation.navigate('Register')}>
            <Text style={styles.btnPrimaryText}>{tr.getStarted}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnSecondary} onPress={() => navigation.navigate('Login')}>
            <Text style={styles.btnSecondaryText}>{tr.alreadyHaveAccount}</Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerLogo}>🌱 AgriLink Ethiopia</Text>
          <Text style={styles.footerTagline}>Connecting Farmers to Markets</Text>
          <View style={styles.footerDivider} />
          <View style={styles.footerLinks}>
            <Text style={styles.footerLink}>About</Text>
            <Text style={styles.footerDot}>•</Text>
            <Text style={styles.footerLink}>Contact</Text>
            <Text style={styles.footerDot}>•</Text>
            <Text style={styles.footerLink}>Privacy</Text>
          </View>
          <Text style={styles.footerCopy}>© 2026 AgriLink Ethiopia. All rights reserved.</Text>
        </View>
      </ScrollView>
    </View>
  );
}

function TrustPill({ label }: { label: string }) {
  return (
    <View style={styles.trustPillInline}>
      <Text style={styles.trustLabel}>{label}</Text>
    </View>
  );
}

function ListingRow({ item, showFarmer, verifiedLabel }: { item: Listing; showFarmer?: boolean; verifiedLabel: string }) {
  return (
    <View style={styles.row}>
      <View style={styles.rowThumb}>
        {item.imageUrl
          ? <Image source={{ uri: item.imageUrl }} style={styles.thumbImg} />
          : <Text style={styles.thumbEmoji}>🌾</Text>}
      </View>
      <View style={styles.rowBody}>
        <View style={styles.rowHeader}>
          <Text style={styles.rowCrop}>{item?.cropName || 'N/A'}</Text>
          <View style={[styles.statusBadge, item.status === 'active' ? styles.badgeGreen : styles.badgeGray]}>
            <Text style={[styles.badgeText, item.status === 'active' ? styles.badgeTextGreen : styles.badgeTextGray]}>
              {item.status}
            </Text>
          </View>
        </View>
        {showFarmer && (
          <View style={styles.rowDetail}>
            <Text style={styles.rowLabel}>Farmer:</Text>
            <Text style={styles.rowValue}>{item.farmerName}</Text>
          </View>
        )}
        {showFarmer && item.farmerRegion && (
          <View style={styles.rowDetail}>
            <Text style={styles.rowLabel}>Region:</Text>
            <Text style={styles.rowValue}>{item.farmerRegion}</Text>
          </View>
        )}
        <View style={styles.rowDetail}>
          <Text style={styles.rowLabel}>Quantity:</Text>
          <Text style={styles.rowValue}>{item.quantity} {item.unit}</Text>
        </View>
        <View style={styles.rowDetail}>
          <Text style={styles.rowLabel}>Price:</Text>
          <Text style={styles.rowPrice}>{item.pricePerUnit} ETB/{item.unit}</Text>
        </View>
        {item.location && (
          <View style={styles.rowDetail}>
            <Text style={styles.rowLabel}>Location:</Text>
            <Text style={styles.rowValue}>{item.location}</Text>
          </View>
        )}
      </View>
    </View>
  );
}

function TransporterRow({ item, verifiedLabel }: { item: TransporterPublic; verifiedLabel: string }) {
  return (
    <View style={styles.row}>
      <View style={styles.rowThumb}>
        {item.vehicleImageUrl
          ? <Image source={{ uri: item.vehicleImageUrl }} style={styles.thumbImg} />
          : <Text style={styles.thumbEmoji}>🚚</Text>}
      </View>
      <View style={styles.rowBody}>
        <View style={styles.rowHeader}>
          <Text style={styles.rowCrop}>{item.fullName}</Text>
          <View style={[styles.statusBadge, styles.badgeGreen]}>
            <Text style={[styles.badgeText, styles.badgeTextGreen]}>{verifiedLabel}</Text>
          </View>
        </View>
        <View style={styles.rowDetail}>
          <Text style={styles.rowLabel}>Phone:</Text>
          <Text style={styles.rowValue}>{item.phone}</Text>
        </View>
        {item.region && (
          <View style={styles.rowDetail}>
            <Text style={styles.rowLabel}>Region:</Text>
            <Text style={styles.rowValue}>{item.region}</Text>
          </View>
        )}
        {item.vehicleType && (
          <View style={styles.rowDetail}>
            <Text style={styles.rowLabel}>Vehicle Type:</Text>
            <Text style={styles.rowValue}>{item.vehicleType}</Text>
          </View>
        )}
        {item.vehicleCapacity && (
          <View style={styles.rowDetail}>
            <Text style={styles.rowLabel}>Capacity:</Text>
            <Text style={styles.rowPrice}>{item.vehicleCapacity}</Text>
          </View>
        )}
      </View>
    </View>
  );
}

function SectionCard({ title, subtitle, count, countLabel, children }: {
  title: string; subtitle: string; count: number; countLabel: string; children: React.ReactNode;
}) {
  return (
    <View style={styles.sectionCard}>
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>{title}</Text>
          <Text style={styles.sectionSub}>{subtitle}</Text>
        </View>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{count} {countLabel}</Text>
        </View>
      </View>
      {children}
    </View>
  );
}

function Step({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  return (
    <View style={styles.step}>
      <View style={styles.stepIcon}><Text style={styles.stepEmoji}>{icon}</Text></View>
      <Text style={styles.stepTitle}>{title}</Text>
      <Text style={styles.stepDesc}>{desc}</Text>
    </View>
  );
}

function RoleCard({ icon, title, desc, onPress }: { icon: string; title: string; desc: string; onPress: () => void }) {
  return (
    <TouchableOpacity style={styles.roleCard} onPress={onPress}>
      <Text style={styles.roleIcon}>{icon}</Text>
      <Text style={styles.roleTitle}>{title}</Text>
      <Text style={styles.roleDesc}>{desc}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  
  heroContainer: { 
    width, 
    height: HERO_HEIGHT, 
    position: 'relative', 
    backgroundColor: '#000' 
  },
  heroImage: { 
    width, 
    height: HERO_HEIGHT, 
    position: 'absolute', 
    top: 0, 
    left: 0 
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  heroContent: {
    alignItems: 'center',
  },
  badge: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    textShadow: '0px 1px 3px rgba(0,0,0,0.75)',
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 8,
    textShadow: '0px 2px 4px rgba(0,0,0,0.75)',
  },
  heroSubtitle: {
    fontSize: 14,
    color: '#f0fdf4',
    textAlign: 'center',
    lineHeight: 20,
    textShadow: '0px 1px 3px rgba(0,0,0,0.75)',
  },
  languageSwitcherContainer: {
    position: 'absolute',
    top: 48,
    right: 16,
  },
  
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', padding: 12, gap: 8 },
  statCard: { width: '48%', backgroundColor: colors.card, borderRadius: 12, padding: 16, alignItems: 'center', borderWidth: 1, borderColor: colors.border },
  statIcon: { fontSize: 32, marginBottom: 8 },
  statValue: { fontSize: 24, fontWeight: '700', color: colors.foreground },
  statLabel: { fontSize: 11, color: colors.mutedForeground, marginTop: 4 },
  
  section: { padding: 16 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.foreground, marginBottom: 12 },
  
  trustBadge: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    gap: 12,
    alignItems: 'center',
    backgroundColor: '#f0fdf4',
    borderColor: '#86efac',
  },
  trustIcon: { fontSize: 32 },
  trustBody: { flex: 1 },
  trustTitle: { fontSize: 14, fontWeight: '700', color: colors.foreground },
  trustSub: { fontSize: 12, color: colors.mutedForeground, marginTop: 2 },
  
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
    borderRadius: 24,
    backgroundColor: colors.muted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuIcon: { fontSize: 24 },
  menuContent: { flex: 1 },
  menuTitle: { fontSize: 16, fontWeight: '700', color: colors.foreground, marginBottom: 2 },
  menuSubtitle: { fontSize: 12, color: colors.mutedForeground },
  menuBadge: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginRight: 8,
    minWidth: 28,
    alignItems: 'center',
  },
  menuBadgeText: { fontSize: 12, fontWeight: '700', color: '#fff' },
  menuArrow: { fontSize: 24, color: colors.mutedForeground },
  
  rolesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  roleCard: {
    width: '48%', 
    backgroundColor: colors.card, 
    borderRadius: 12, 
    padding: 16,
    borderWidth: 1, 
    borderColor: colors.border,
    alignItems: 'center',
  },
  roleIcon: { fontSize: 32, marginBottom: 8 },
  roleTitle: { fontSize: 14, fontWeight: '700', color: colors.foreground, marginBottom: 4, textAlign: 'center' },
  roleDesc: { fontSize: 12, color: colors.mutedForeground, textAlign: 'center', lineHeight: 16 },
  
  ctaSection: { padding: 16, gap: 12, marginBottom: 0 },
  btnPrimary: { backgroundColor: colors.primary, borderRadius: 12, padding: 16, alignItems: 'center' },
  btnPrimaryText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  btnSecondary: { borderWidth: 1.5, borderColor: colors.primary, borderRadius: 12, padding: 16, alignItems: 'center' },
  btnSecondaryText: { color: colors.primary, fontSize: 15, fontWeight: '600' },
  
  footer: {
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    padding: 24,
    alignItems: 'center',
    marginTop: 16,
  },
  footerLogo: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.primary,
    marginBottom: 4,
  },
  footerTagline: {
    fontSize: 13,
    color: colors.mutedForeground,
    marginBottom: 16,
  },
  footerDivider: {
    width: 60,
    height: 2,
    backgroundColor: colors.border,
    borderRadius: 1,
    marginBottom: 16,
  },
  footerLinks: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  footerLink: {
    fontSize: 13,
    color: colors.foreground,
    fontWeight: '600',
  },
  footerDot: {
    fontSize: 13,
    color: colors.mutedForeground,
  },
  footerCopy: {
    fontSize: 11,
    color: colors.mutedForeground,
    textAlign: 'center',
  },
});
