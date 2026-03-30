import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, rspacing, rfonts, scale } from '../constants/theme';

const FEATURES = [
  {
    title: 'Protección de Acuerdos',
    text: 'Mantenemos un registro legal de lo acordado para tu seguridad.',
    icon: 'document-text-outline',
  },
  {
    title: 'Soporte WORKNEX',
    text: 'Podemos intervenir en caso de disputas solo si el chat es interno.',
    icon: 'headset-outline',
  },
  {
    title: 'Pagos Seguros',
    text: 'Tu pago se mantiene en depósito hasta que apruebes el trabajo. Garantía WORKNEX™.',
    icon: 'card-outline',
  },
];

export default function MessageSecurityScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Seguridad en tus Mensajes</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroIcon}>
          <View style={styles.heroCircle}>
            <View style={styles.shieldWrap}>
              <Ionicons name="shield-checkmark" size={72} color={colors.primary} />
              <View style={[styles.bubbleIcon, { width: 72, height: 72 }]}>
                <Ionicons name="chatbubble" size={32} color={colors.white} />
              </View>
              <View style={styles.lockIcon}>
                <Ionicons name="lock-closed" size={18} color={colors.green} />
              </View>
            </View>
          </View>
        </View>

        <Text style={styles.mainTitle}>Tu seguridad es nuestra prioridad</Text>
        <Text style={styles.mainDesc}>
          Mantener tus conversaciones dentro de WORKNEX te garantiza una
          experiencia segura y respaldada.
        </Text>

        {FEATURES.map((f, i) => (
          <View key={i} style={styles.featureCard}>
            <View style={styles.featureIconWrap}>
              <Ionicons name={f.icon} size={28} color={colors.primary} />
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>{f.title}</Text>
              <Text style={styles.featureText}>{f.text}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.primaryBtnText}>Entendido, continuar en WORKNEX</Text>
          <Ionicons name="arrow-forward" size={20} color={colors.white} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: rspacing.screen,
    paddingVertical: 16,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.greyBorder,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  backBtn: { padding: 4 },
  headerTitle: {
    flex: 1,
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.xl,
    color: colors.textDark,
    textAlign: 'center',
  },
  headerSpacer: { width: 32 },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: rspacing.screen, paddingBottom: scale(100) },
  heroIcon: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 24,
  },
  heroCircle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: colors.logoCardBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shieldWrap: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bubbleIcon: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockIcon: {
    position: 'absolute',
    bottom: -2,
    right: -4,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.green,
  },
  mainTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 24,
    color: colors.textDark,
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 32,
  },
  mainDesc: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.lg,
    color: colors.textLight,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.white,
    borderRadius: scale(16),
    padding: rspacing.lg,
    marginBottom: 16,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  featureIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primaryLightBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  featureContent: { flex: 1 },
  featureTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.lg,
    color: colors.textDark,
    marginBottom: 8,
  },
  featureText: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.md,
    color: colors.textLight,
    lineHeight: 22,
  },
  footer: {
    padding: rspacing.lg,
    paddingBottom: 32,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.greyBorder,
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 16,
    backgroundColor: colors.primary,
    borderRadius: scale(12),
  },
  primaryBtnText: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.lg,
    color: colors.white,
  },
});
