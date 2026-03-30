import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ActionButton from '../components/ActionButton';
import { colors, rspacing } from '../constants/theme';

export default function RequestSuccessScreen({ navigation }) {
  const handleDashboard = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'DashboardTabs', params: { mode: 'client' } }],
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleDashboard}>
          <Ionicons name="close" size={24} color={colors.textDark} />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.iconWrapper}>
          <Ionicons name="checkmark" size={64} color={colors.white} />
        </View>
        <Text style={styles.title}>Solicitud publicada con éxito</Text>
        <Text style={styles.message}>
          Tu solicitud ya es visible en WORKNEX. Los profesionales verificados
          podrán enviarte propuestas pronto.
        </Text>

        <ActionButton
          title="Ir al Dashboard"
          onPress={handleDashboard}
          style={styles.button}
        />

        <TouchableOpacity onPress={handleDashboard}>
          <Text style={styles.linkText}>Volver al inicio</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: rspacing.screen,
    paddingVertical: 16,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: rspacing.screen,
    paddingTop: 48,
  },
  iconWrapper: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  title: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 22,
    color: colors.textDark,
    marginBottom: 16,
    textAlign: 'center',
  },
  message: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 16,
    color: colors.textLight,
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 32,
  },
  button: {
    width: '100%',
    marginBottom: 24,
  },
  linkText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: 14,
    color: colors.primary,
  },
});
