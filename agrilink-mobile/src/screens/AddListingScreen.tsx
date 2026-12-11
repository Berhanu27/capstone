import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, Image,
  ActivityIndicator, Alert, ScrollView, KeyboardAvoidingView, Platform,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useApp } from '../context/AppContext';
import { getListingUploadPreset, uploadToCloudinary } from '../lib/cloudinary';
import t from '../lib/i18n';

export default function AddListingScreen({ navigation }: any) {
  const { currentUser, addListing, language } = useApp();
  const tr = t[language];
  const [cropName, setCropName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState('kg');
  const [price, setPrice] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [listingImage, setListingImage] = useState<{ uri: string; name?: string; type?: string } | null>(null);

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
  };

  const handleSubmit = async () => {
    if (!cropName.trim() || !quantity.trim() || !price.trim()) {
      Alert.alert(tr.error, tr.cropQuantityPriceRequired);
      return;
    }
    if (!currentUser) return;

    setLoading(true);
    let imageUrl: string | undefined;
    try {
      if (listingImage) {
        imageUrl = await uploadToCloudinary(listingImage, getListingUploadPreset());
      }
    } catch (error) {
      console.error('Listing image upload failed', error);
      Alert.alert(tr.error, tr.imageUploadFailed);
      setLoading(false);
      return;
    }

    const success = await addListing({
      farmerId: currentUser.id,
      farmerName: currentUser.name,
      farmerRegion: currentUser.region,
      farmerVerified: currentUser.verified,
      cropName: cropName.trim(),
      quantity: quantity.trim(),
      unit: unit.trim() || 'kg',
      pricePerUnit: Number(price),
      totalPrice: Number(price),
      location: location.trim() || currentUser.region,
      status: 'active',
      description: description.trim(),
      imageUrl,
      views: 0,
      inquiries: 0,
    });
    setLoading(false);

    if (success) {
      Alert.alert(tr.success, tr.listingAdded, [{ text: 'OK', onPress: () => navigation.goBack() }]);
    } else {
      Alert.alert(tr.error, tr.failedToAddListing);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.inner} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>{tr.addListing}</Text>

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
          <Text style={styles.imageButtonText}>{tr.chooseImage}</Text>
        </TouchableOpacity>
        {listingImage?.uri ? (
          <Image source={{ uri: listingImage.uri }} style={styles.imagePreview} />
        ) : null}

        <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>{tr.postListing}</Text>}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb' },
  inner: { padding: 20, paddingTop: 48 },
  title: { fontSize: 22, fontWeight: '700', color: '#111827', marginBottom: 20 },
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
