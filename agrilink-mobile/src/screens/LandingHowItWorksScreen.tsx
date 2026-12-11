import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../lib/theme';
import { useApp } from '../context/AppContext';
import t from '../lib/i18n';

export default function LandingHowItWorksScreen({ navigation }: any) {
  const { language } = useApp();
  const tr = t[language];

  const steps = [
    { icon: '🌾', title: tr.farmersListProduce, desc: tr.farmersListDesc },
    { icon: '🛒', title: tr.buyersFind, desc: tr.buyersDesc },
    { icon: '🚚', title: tr.transportersDeliver, desc: tr.transportersDesc },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{tr.howItWorks}</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView>
        <View style={styles.section}>
          <Text style={styles.intro}>
            AgriLink connects farmers, buyers, cooperatives, and transporters in Ethiopia's agricultural marketplace.
          </Text>

          {steps.map((step, index) => (
            <View key={index} style={styles.stepCard}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{index + 1}</Text>
              </View>
              <View style={styles.stepIcon}>
                <Text style={styles.stepEmoji}>{step.icon}</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>{step.title}</Text>
                <Text style={styles.stepDesc}>{step.desc}</Text>
              </View>
            </View>
          ))}

          <View style={styles.featuresCard}>
            <Text style={styles.featuresTitle}>Key Features</Text>
            <View style={styles.feature}>
              <Text style={styles.featureIcon}>✓</Text>
              <Text style={styles.featureText}>{tr.verifiedUsers}</Text>
            </View>
            <View style={styles.feature}>
              <Text style={styles.featureIcon}>✓</Text>
              <Text style={styles.featureText}>{tr.transparentPricing}</Text>
            </View>
            <View style={styles.feature}>
              <Text style={styles.featureIcon}>✓</Text>
              <Text style={styles.featureText}>{tr.directContact}</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.ctaButton}
            onPress={() => navigation.navigate('Register')}
          >
            <Text style={styles.ctaButtonText}>{tr.getStarted}</Text>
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
  
  section: { padding: 16 },
  intro: {
    fontSize: 15,
    color: colors.mutedForeground,
    lineHeight: 22,
    marginBottom: 24,
    textAlign: 'center',
  },
  
  stepCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border,
    position: 'relative',
  },
  stepNumber: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumberText: { fontSize: 16, fontWeight: '700', color: '#fff' },
  stepIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.muted,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  stepEmoji: { fontSize: 32 },
  stepContent: {},
  stepTitle: { fontSize: 18, fontWeight: '700', color: colors.foreground, marginBottom: 8 },
  stepDesc: { fontSize: 14, color: colors.mutedForeground, lineHeight: 20 },
  
  featuresCard: {
    backgroundColor: '#f0fdf4',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#86efac',
  },
  featuresTitle: { fontSize: 18, fontWeight: '700', color: colors.foreground, marginBottom: 16 },
  feature: { flexDirection: 'row', alignItems: 'center', marginBottom: 12, gap: 12 },
  featureIcon: { fontSize: 20, color: colors.primary },
  featureText: { fontSize: 15, color: colors.foreground, fontWeight: '600' },
  
  ctaButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  ctaButtonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
