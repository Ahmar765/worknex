import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, rspacing } from '../constants/theme';

export default function ValidationInProgressScreen({ navigation, route }) {
  const mode = route?.params?.mode || 'client';

  const goToDashboard = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Dashboard', params: { mode } }],
    });
  };

  const handleGoHome = goToDashboard;
  const handleExplore = goToDashboard;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.logo}>WORKNEX</Text>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.iconWrapper}>
          <View style={styles.hourglassIcon}>
            <Ionicons name="hourglass" size={80} color={colors.primary} />
            <View style={styles.notifBadge}>
              <Ionicons name="alert" size={16} color="#F59E0B" />
            </View>
          </View>
        </View>

        <Text style={styles.title}>En validación</Text>
        <Text style={styles.message}>
          Estamos revisando tu información para asegurar la seguridad y calidad
          de la comunidad WORKNEX.
        </Text>
        <Text style={styles.whileWait}>
          Mientras esperas, puedes explorar soluciones, completar tu perfil o
          revisar la documentación disponible.
        </Text>

        <View style={styles.timeBadge}>
          <Ionicons name="time" size={16} color={colors.primary} />
          <Text style={styles.timeText}>Usualmente {'<'}24h</Text>
        </View>

        <TouchableOpacity style={styles.homeButton} onPress={handleGoHome}>
          <Ionicons name="home" size={20} color={colors.white} />
          <Text style={styles.homeButtonText}>Ir al Inicio</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.exploreLink} onPress={handleExplore}>
          <Text style={styles.exploreText}>Explorar WORKNEX</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.supportLink}>
          <Text style={styles.supportText}>
            ¿Necesitas ayuda? Contactar Soporte
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: rspacing.screen,
    paddingVertical: 16,
    alignItems: 'center',
  },
  logo: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 20,
    color: colors.primary,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: rspacing.screen,
    paddingTop: 32,
    paddingBottom: 40,
    alignItems: 'center',
  },
  iconWrapper: {
    marginBottom: 24,
  },
  hourglassIcon: {
    position: 'relative',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.primaryLightBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.primaryLightBg,
  },
  title: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 24,
    color: colors.textDark,
    marginBottom: 16,
    textAlign: 'center',
  },
  message: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 16,
    color: colors.textLight,
    lineHeight: 24,
    marginBottom: 12,
    textAlign: 'center',
  },
  whileWait: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 14,
    color: colors.textMuted,
    lineHeight: 22,
    marginBottom: 24,
    textAlign: 'center',
  },
  timeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: colors.primaryLightBg,
    borderRadius: 20,
    marginBottom: 32,
  },
  timeText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: 14,
    color: colors.primary,
  },
  homeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    width: '100%',
    paddingVertical: 16,
    backgroundColor: colors.primary,
    borderRadius: 12,
    marginBottom: 24,
  },
  homeButtonText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: 16,
    color: colors.white,
  },
  exploreLink: {
    marginBottom: 32,
  },
  exploreText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: 16,
    color: colors.primary,
  },
  supportLink: {},
  supportText: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 14,
    color: colors.textMuted,
  },
});
