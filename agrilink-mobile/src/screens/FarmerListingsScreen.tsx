import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert, Modal } from 'react-native';
import { useApp } from '../context/AppContext';
import { colors } from '../lib/theme';
import t from '../lib/i18n';
import { api, ApiError } from '../lib/api';

export default function FarmerListingsScreen({ navigation }: any) {
  const { currentUser, listings, language, loadListings } = useApp();
  const tr = t[language];
  const [menuVisible, setMenuVisible] = React.useState<string | null>(null);

  const myListings = listings.filter(l => l.farmerId === currentUser?.id);

  const handleDelete = async (listingId: string) => {
    Alert.alert(tr.confirmDelete, tr.areYouSure, [
      { text: tr.cancel, style: 'cancel' },
      {
        text: tr.delete,
        style: 'destructive',
        onPress: async () => {
          try {
            const numericId = parseInt(listingId.split('-')[1]);
            await api.listings.delete(numericId);
            await loadListings();
            Alert.alert(tr.success, tr.listingDeleted);
          } catch (error) {
            Alert.alert(tr.error, tr.failedToDelete);
          }
        }
      }
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← {tr.back}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{tr.myListings}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{myListings.length}</Text>
        </View>
      </View>

      <ScrollView>
        {currentUser?.verified && (
          <TouchableOpacity 
            style={styles.addButton}
            onPress={() => navigation.navigate('Add')}
          >
            <Text style={styles.addButtonText}>➕ {tr.addNewProduce}</Text>
          </TouchableOpacity>
        )}

        <View style={styles.section}>
          {myListings.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>📦</Text>
              <Text style={styles.emptyText}>{tr.noListingsYet}</Text>
              {currentUser?.verified && (
                <TouchableOpacity 
                  style={styles.emptyButton}
                  onPress={() => navigation.navigate('Add')}
                >
                  <Text style={styles.emptyButtonText}>{tr.createFirstListing}</Text>
                </TouchableOpacity>
              )}
            </View>
          ) : (
            myListings.map(listing => (
              <View key={listing.id} style={styles.card}>
                <View style={styles.cardHeader}>
                  <View style={styles.cardLeft}>
                    <Text style={styles.cardTitle}>{listing.cropName || 'N/A'}</Text>
                    <View style={[styles.statusBadge, listing.status === 'active' && styles.statusActive]}>
                      <Text style={styles.statusText}>{listing.status}</Text>
                    </View>
                  </View>
                  <TouchableOpacity
                    style={styles.menuButton}
                    onPress={() => setMenuVisible(listing.id)}
                  >
                    <Text style={styles.menuIcon}>⋮</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.cardBody}>
                  <View style={styles.cardRow}>
                    <Text style={styles.cardLabel}>{tr.quantity}:</Text>
                    <Text style={styles.cardValue}>{listing.quantity} {listing.unit}</Text>
                  </View>
                  <View style={styles.cardRow}>
                    <Text style={styles.cardLabel}>{tr.price}:</Text>
                    <Text style={styles.cardPrice}>{listing.pricePerUnit} ETB/{listing.unit}</Text>
                  </View>
                  <View style={styles.cardRow}>
                    <Text style={styles.cardLabel}>{tr.location}:</Text>
                    <Text style={styles.cardValue}>{listing.location || 'N/A'}</Text>
                  </View>
                  <View style={styles.cardRow}>
                    <Text style={styles.cardLabel}>{tr.views}:</Text>
                    <Text style={styles.cardValue}>{listing.views} • {listing.inquiries} {tr.inquiries}</Text>
                  </View>
                </View>

                {/* Dropdown Menu */}
                {menuVisible === listing.id && (
                  <Modal
                    transparent
                    visible={menuVisible === listing.id}
                    onRequestClose={() => setMenuVisible(null)}
                    animationType="fade"
                  >
                    <TouchableOpacity 
                      style={styles.modalOverlay}
                      activeOpacity={1}
                      onPress={() => setMenuVisible(null)}
                    >
                      <View style={styles.menuDropdown}>
                        <TouchableOpacity 
                          style={styles.menuItem}
                          onPress={() => {
                            setMenuVisible(null);
                            // Serialize listing to avoid navigation issues
                            const serializedListing = {
                              id: listing.id,
                              farmerId: listing.farmerId,
                              cropName: listing.cropName || 'Product',
                              quantity: listing.quantity || '',
                              unit: listing.unit || 'kg',
                              pricePerUnit: listing.pricePerUnit || 0,
                              location: listing.location || '',
                              description: listing.description || '',
                              imageUrl: listing.imageUrl || null,
                              status: listing.status || 'active',
                            };
                            navigation.navigate('EditListing', { listing: serializedListing });
                          }}
                        >
                          <Text style={styles.menuItemIcon}>✏️</Text>
                          <Text style={styles.menuItemText}>{tr.edit}</Text>
                        </TouchableOpacity>
                        <TouchableOpacity 
                          style={styles.menuItem}
                          onPress={() => {
                            setMenuVisible(null);
                            handleDelete(listing.id);
                          }}
                        >
                          <Text style={styles.menuItemIcon}>🗑️</Text>
                          <Text style={[styles.menuItemText, styles.menuItemTextDanger]}>{tr.delete}</Text>
                        </TouchableOpacity>
                      </View>
                    </TouchableOpacity>
                  </Modal>
                )}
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
  
  addButton: {
    margin: 16,
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  addButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  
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
  cardLeft: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: colors.foreground },
  statusBadge: {
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    backgroundColor: colors.muted,
  },
  statusActive: { backgroundColor: '#dcfce7' },
  statusText: { fontSize: 11, fontWeight: '600', color: colors.foreground },
  
  cardBody: { gap: 8 },
  cardRow: { flexDirection: 'row', justifyContent: 'space-between' },
  cardLabel: { fontSize: 13, color: colors.mutedForeground },
  cardValue: { fontSize: 13, fontWeight: '600', color: colors.foreground },
  cardPrice: { fontSize: 13, fontWeight: '700', color: colors.primary },
  
  menuButton: { padding: 4 },
  menuIcon: { fontSize: 20, color: colors.mutedForeground, fontWeight: '700' },
  
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuDropdown: {
    backgroundColor: colors.card,
    borderRadius: 8,
    minWidth: 160,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
    borderWidth: 1,
    borderColor: colors.border,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    gap: 12,
  },
  menuItemIcon: { fontSize: 16 },
  menuItemText: { fontSize: 14, fontWeight: '600', color: colors.foreground },
  menuItemTextDanger: { color: '#991b1b' },
  
  emptyState: {
    alignItems: 'center',
    padding: 48,
  },
  emptyIcon: { fontSize: 64, marginBottom: 16 },
  emptyText: { fontSize: 16, color: colors.mutedForeground, marginBottom: 16 },
  emptyButton: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  emptyButtonText: { color: '#fff', fontSize: 14, fontWeight: '600' },
});
