import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, Image,
  ActivityIndicator, Alert, ScrollView, KeyboardAvoidingView, Platform,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useApp } from '../context/AppContext';
import { getListingUploadPreset, uploadToCloudinary } from '../lib/cloudinary';
import t from '../lib/i18n';

export default function EditListingScreen({ route, navigation }: any) {
  const { listing } = route.params || {};
  const { currentUser, updateListing, language } = useApp();
  const tr = t[language];
  
  // Safety check - if listing is undefined, show error screen
  if (!listing) {
    return (
      <View style={styles.container}>
        <View style={styles.inner}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Text style={styles.backText}>← {tr.back}</Text>
          </TouchableOpacity>
          <Text style={styles.errorText}>Listing not found</Text>
        </View>
      </View>
    );
  }
  
  const [cropName, setCropName] = useState(listing.cropName || '');
  const [quantity, setQuantity] = useState(listing.quantity || '');
  const [unit, setUnit] = useState(listing.unit || 'kg');
  const [price, setPrice] = useState(String(listing.pricePerUnit || ''));
  const [location, setLocation] = useState(listing.location || '');
  const [description, setDescription] = useState(listing.description || '');
  const [loading, setLoading] = useState(false);
  const [listingImage, setListingImage] = useState<{ uri: string; name?: string; type?: string } | null>(
    listing.imageUrl ? { uri: listing.imageUrl } : null
  );
  const [imageChanged, setImageChanged] = useState(false);

  const pickListingImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });

    if (result.canceled || !result.assets?.length) return;
    const asset = result.assets[0];
    setListingImage({
      uri: asset.uri,
      name: asset.fileName || 'listing.jpg',
      type: asset.mimeType || 'image/jpeg',
    });
    setImageChanged(true);
  };

  const handleSubmit = async () => {
    if (!cropName.trim() || !quantity.trim() || !price.trim()) {
      Alert.alert(tr.error, tr.cropQuantityPriceRequired);
      return;
    }
    if (!currentUser) return;

    setLoading(true);
    let imageUrl: string | undefined = listing.imageUrl;
    
    try {
      // Only upload new image if it was changed
      if (imageChanged && listingImage && !listingImage.uri.startsWith('http')) {
        imageUrl = await uploadToCloudinary(listingImage, getListingUploadPreset());
      }
    } catch (error) {
      console.error('Listing image upload failed', error);
      Alert.alert(tr.error, tr.imageUploadFailed);
      setLoading(false);
      return;
    }

    const success = await updateListing(listing.id, {
      cropName: cropName.trim(),
      quantity: quantity.trim(),
      unit: unit.trim() || 'kg',
      pricePerUnit: Number(price),
      totalPrice: Number(price),
      location: location.trim() || currentUser.region,
      description: description.trim(),
      imageUrl,
    });
    
    setLoading(false);

    if (success) {
      Alert.alert(tr.success, tr.listingUpdated, [{ text: 'OK', onPress: () => navigation.goBack() }]);
    } else {
      Alert.alert(tr.error, tr.failedToUpdateListing);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.inner} keyboardShouldPersistTaps="handled">
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>← {tr.back}</Text>
        </TouchableOpacity>
        
        <Text style={styles.title}>{tr.editListing}</Text>

        <Text style={styles.label}>{tr.cropNameLabel} *</Text>
        <TextInput style={styles.input} placeholder={tr.cropNamePlaceholder} value={cropName} onChangeText={setCropName} />

        <Text style={styles.label}>{tr.quantityLabel} *</Text>
        <TextInput style={styles.input} placeholder={tr.quantityPlaceholder} value={quantity} onChangeText={setQuantity} keyboardType="numeric" />

        <Text style={styles.label}>{tr.unitLabel}</Text>
        <TextInput style={styles.input} placeholder={tr.unitPlaceholder} value={unit} onChangeText={setUnit} />

        <Text style={styles.label}>{tr.pricePerUnitLabel} *</Text>
        <TextInput style={styles.input} placeholder={tr.pricePlaceholder} value={price} onChangeText={setPrice} keyboardType="numeric" />

        <Text style={styles.label}>{tr.locationLabel}</Text>
        <TextInput style={styles.input} placeholder={tr.locationPlaceholder} value={location} onChangeText={setLocation} />

        <Text style={styles.label}>{tr.descriptionLabel}</Text>
        <TextInput
          style={[styles.input, styles.textarea]}
          placeholder={tr.descriptionPlaceholder}
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={3}
        />

        <Text style={styles.label}>{tr.listingImageLabel}</Text>
        <TouchableOpacity style={styles.imageButton} onPress={pickListingImage}>
          <Text style={styles.imageButtonText}>
            {listingImage?.uri ? tr.changeImage : tr.chooseImage}
          </Text>
        </TouchableOpacity>
        {listingImage?.uri ? (
          <Image source={{ uri: listingImage.uri }} style={styles.imagePreview} />
        ) : null}

        <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>{tr.updateListing}</Text>}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb' },
  inner: { padding: 20, paddingTop: 48 },
  backButton: { marginBottom: 16 },
  backText: { color: '#16a34a', fontSize: 16, fontWeight: '600' },
  title: { fontSize: 22, fontWeight: '700', color: '#111827', marginBottom: 20 },
  errorText: { fontSize: 16, color: '#ef4444', textAlign: 'center', marginTop: 20 },
  label: { fontSize: 13, fontWeight: '600', color: '#374151', marginBottom: 6 },
  input: {
    backgroundColor: '#fff', borderWidth: 1, borderColor: '#e5e7eb',
    borderRadius: 10, padding: 13, fontSize: 15, marginBottom: 14,
  },
  textarea: { height: 80, textAlignVertical: 'top' },
  imageButton: {
    backgroundColor: '#fff', borderWidth: 1, borderColor: '#e5e7eb',
    borderRadius: 10, padding: 12, alignItems: 'center', marginBottom: 14,
  },
  imageButtonText: { color: '#111827', fontSize: 14, fontWeight: '600' },
  imagePreview: { width: '100%', height: 180, borderRadius: 10, marginBottom: 14 },
  button: {
    backgroundColor: '#16a34a', borderRadius: 10,
    padding: 16, alignItems: 'center', marginTop: 8,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
