import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image, Alert } from 'react-native';
import { colors } from '../lib/theme';
import { TransporterPublic } from '../types';
import { useApp } from '../context/AppContext';
import t from '../lib/i18n';

export default function LandingTransporterDetailScreen({ route, navigation }: any) {
  const { transporter } = route.params as { transporter: TransporterPublic };
  const { language } = useApp();
  const tr = t[language];

  const handleContactTransporter = () => {
    Alert.alert(tr.loginRequired, tr.loginToContactTransporter, [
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
        <Text style={styles.title}>{transporter.fullName}</Text>
      </View>

      <ScrollView>
        {/* Vehicle Image */}
        <View style={styles.imageContainer}>
          {transporter.vehicleImageUrl ? (
            <Image source={{ uri: transporter.vehicleImageUrl }} style={styles.image} />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Text style={styles.imageEmoji}>🚚</Text>
            </View>
          )}
        </View>

        {/* Transporter Info */}
        <View style={styles.section}>
          <View style={styles.verifiedCard}>
            <Text style={styles.verifiedIcon}>✓</Text>
            <View style={styles.verifiedBody}>
              <Text style={styles.verifiedTitle}>{tr.verified} Transporter</Text>
              <Text style={styles.verifiedSub}>Verified by AgriLink Ethiopia</Text>
            </View>
          </View>

          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>{tr.phone}:</Text>
              <Text style={styles.infoValue}>{transporter.phone}</Text>
            </View>
            {transporter.region && (
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>{tr.region}:</Text>
                <Text style={styles.infoValue}>{transporter.region}</Text>
              </View>
            )}
            {transporter.vehicleType && (
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>{tr.vehicle}:</Text>
                <Text style={styles.infoValue}>{transporter.vehicleType}</Text>
              </View>
            )}
            {transporter.vehicleCapacity && (
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>{tr.capacity}:</Text>
                <Text style={styles.infoValue}>{transporter.vehicleCapacity}</Text>
              </View>
            )}
          </View>

          {/* Contact Button */}
          <TouchableOpacity style={styles.contactButton} onPress={handleContactTransporter}>
            <Text style={styles.contactButtonText}>Request Delivery</Text>
          </TouchableOpacity>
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
  
  verifiedCard: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    gap: 12,
    alignItems: 'center',
    backgroundColor: '#f0fdf4',
    borderColor: '#86efac',
    marginBottom: 16,
  },
  verifiedIcon: { fontSize: 32, color: '#16a34a' },
  verifiedBody: { flex: 1 },
  verifiedTitle: { fontSize: 16, fontWeight: '700', color: colors.foreground },
  verifiedSub: { fontSize: 13, color: colors.mutedForeground, marginTop: 2 },
  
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
  
  contactButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  contactButtonText: { fontSize: 16, fontWeight: '700', color: '#fff' },
});
