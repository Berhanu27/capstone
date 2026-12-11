import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useApp } from '../context/AppContext';
import { colors } from '../lib/theme';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useApp();

  const languages = [
    { code: 'en' as const, label: 'EN', flag: '🇬🇧' },
    { code: 'am' as const, label: 'አማ', flag: '🇪🇹' },
    { code: 'or' as const, label: 'OR', flag: '🇪🇹' },
  ];

  const currentIndex = languages.findIndex(l => l.code === language);
  const currentLang = languages[currentIndex] || languages[0];

  const handlePress = () => {
    const nextIndex = (currentIndex + 1) % languages.length;
    const nextLang = languages[nextIndex].code;
    console.log('🌐 Current language:', language);
    console.log('🌐 Switching to:', nextLang);
    console.log('🌐 setLanguage function:', typeof setLanguage);
    setLanguage(nextLang);
    console.log('🌐 Language switch called');
  };

  console.log('🔄 LanguageSwitcher render - current language:', language, 'label:', currentLang.label);

  return (
    <TouchableOpacity
      style={styles.button}
      onPress={handlePress}
    >
      <Text style={styles.buttonText}>{currentLang.label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    backgroundColor: 'rgba(255,255,255,0.15)',
    minWidth: 50,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#fff',
  },
});
