import React, { useState, useEffect, useRef } from 'react';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { View, ActivityIndicator, StyleSheet, Image } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  useFonts,
  Quicksand_500Medium,
  Quicksand_600SemiBold,
  Quicksand_700Bold,
} from '@expo-google-fonts/quicksand';
import { hydrateLanguageFromStorage } from './src/i18n/index.js';
import AppNavigator from './src/navigation/AppNavigator';

SplashScreen.preventAutoHideAsync().catch(() => {});

const SPLASH_LOGO = require('./assets/worknex-5.png');
const SPLASH_MIN_MS = 2000;

export default function App() {
  const [fontsLoaded] = useFonts({
    Quicksand_500Medium,
    Quicksand_600SemiBold,
    Quicksand_700Bold,
  });
  const [i18nReady, setI18nReady] = useState(false);
  const [splashHoldDone, setSplashHoldDone] = useState(false);
  const appStartedAt = useRef(Date.now());

  useEffect(() => {
    hydrateLanguageFromStorage().finally(() => setI18nReady(true));
  }, []);

  useEffect(() => {
    const elapsed = Date.now() - appStartedAt.current;
    const remaining = Math.max(0, SPLASH_MIN_MS - elapsed);
    const t = setTimeout(() => {
      setSplashHoldDone(true);
    }, remaining);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!fontsLoaded || !i18nReady || !splashHoldDone) return undefined;
    SplashScreen.hideAsync().catch(() => {});
    return undefined;
  }, [fontsLoaded, i18nReady, splashHoldDone]);

  if (!fontsLoaded || !i18nReady || !splashHoldDone) {
    return (
      <View style={styles.loading}>
        <Image source={SPLASH_LOGO} style={styles.loadingLogo} resizeMode="contain" />
        <ActivityIndicator size="large" color="#007bff" style={styles.loadingSpinner} />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <View style={styles.root}>
        <StatusBar style="dark" />
        <AppNavigator />
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000000',
    paddingHorizontal: 32,
  },
  loadingLogo: {
    width: '90%',
    maxWidth: 320,
    height: 140,
    marginBottom: 28,
  },
  loadingSpinner: {
    marginTop: 8,
  },
});
