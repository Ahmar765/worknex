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
import ActionButton from '../components/ActionButton';
import { colors, rspacing, rfonts, scale } from '../constants/theme';

const BENEFITS = [
  'Acceso completo a la plataforma',
  'Periodo promocional de lanzamiento',
  'Acceso a filtros profesionales',
  'Sin comisiones por gestión',
  'Propuestas ilimitadas',
  'Perfil Verificado',
];

export default function SubscriptionScreen({ navigation }) {
  const handleActivate = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Suscripción</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={24} color={colors.textDark} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>
          Activa tu acceso profesional en WORKNEX
        </Text>
        <Text style={styles.subtitle}>
          Conecta con clientes reales, responde a solicitudes verificadas y
          gestiona tus propuestas en un solo lugar.
        </Text>

        <View style={styles.benefitsCard}>
          <Text style={styles.benefitsTitle}>
            Acceso Profesional - Fase Inicial
          </Text>
          {BENEFITS.map((benefit, i) => (
            <View key={i} style={styles.benefitRow}>
              <Ionicons name="checkmark-circle" size={22} color={colors.green} />
              <Text style={styles.benefitText}>{benefit}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.activateBtn} onPress={handleActivate}>
          <Text style={styles.activateBtnText}>Activar Acceso Profesional</Text>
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
    borderBottomWidth: 1,
    borderBottomColor: colors.greyBorder,
  },
  headerTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.xl,
    color: colors.textDark,
    marginLeft: 16,
    flex: 1,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: rspacing.screen, paddingBottom: scale(100) },
  title: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 24,
    color: colors.textDark,
    marginTop: 24,
    marginBottom: 12,
    lineHeight: 32,
  },
  subtitle: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.lg,
    color: colors.textLight,
    lineHeight: 24,
    marginBottom: 32,
  },
  benefitsCard: {
    backgroundColor: colors.white,
    borderRadius: scale(16),
    padding: rspacing.lg,
    borderWidth: 1,
    borderColor: colors.greyBorder,
  },
  benefitsTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.xl,
    color: colors.textDark,
    marginBottom: 20,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  benefitText: {
    flex: 1,
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.lg,
    color: colors.textDark,
  },
  footer: {
    padding: rspacing.lg,
    paddingBottom: 32,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.greyBorder,
  },
  activateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 16,
    backgroundColor: colors.primary,
    borderRadius: scale(12),
  },
  activateBtnText: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.lg,
    color: colors.white,
  },
});
