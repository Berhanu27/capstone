import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useApp } from '../context/AppContext';
import { colors } from '../lib/theme';
import t from '../lib/i18n';

export default function CooperativeMembersScreen({ navigation }: any) {
  const { currentUser, language } = useApp();
  const tr = t[language];
  const memberCount = currentUser?.memberCount || 0;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← {tr.back}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{tr.members}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{memberCount}</Text>
        </View>
      </View>

      <ScrollView>
        <View style={styles.section}>
          <View style={styles.infoCard}>
            <Text style={styles.infoIcon}>👥</Text>
            <Text style={styles.infoTitle}>{tr.totalMembers}</Text>
            <Text style={styles.infoValue}>{memberCount}</Text>
            <Text style={styles.infoSub}>{tr.activeCooperativeMembers}</Text>
          </View>

          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>📋</Text>
            <Text style={styles.emptyText}>{tr.memberManagementSoon}</Text>
            <Text style={styles.emptySubtext}>
              {tr.viewManageMembers}
            </Text>
          </View>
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
  infoCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 24,
  },
  infoIcon: { fontSize: 48, marginBottom: 12 },
  infoTitle: { fontSize: 14, color: colors.mutedForeground, marginBottom: 8 },
  infoValue: { fontSize: 36, fontWeight: '800', color: colors.primary, marginBottom: 4 },
  infoSub: { fontSize: 13, color: colors.mutedForeground },
  
  emptyState: {
    alignItems: 'center',
    padding: 48,
  },
  emptyIcon: { fontSize: 64, marginBottom: 16 },
  emptyText: { fontSize: 16, fontWeight: '600', color: colors.foreground, marginBottom: 8 },
  emptySubtext: { fontSize: 14, color: colors.mutedForeground, textAlign: 'center' },
});
