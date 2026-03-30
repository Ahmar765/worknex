import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Logo from '../components/Logo';
import { colors } from '../constants/theme';

export default function MainScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Logo size="medium" />
        <Text style={styles.welcome}>Welcome to Worknex</Text>
        <Text style={styles.subtitle}>
          You've completed onboarding. This is your main app screen.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  welcome: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 24,
    color: colors.textDark,
    marginTop: 24,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 16,
    color: colors.textLight,
    marginTop: 12,
    textAlign: 'center',
  },
});
