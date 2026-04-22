import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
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
import { colors, scale } from '../constants/theme';
import useResponsiveStyles from '../hooks/useResponsiveStyles';

const BENEFIT_KEYS = ['b1', 'b2', 'b3', 'b4', 'b5', 'b6'];

function createSubscriptionStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  const columnMax = Math.min(layout.width - pad * 2, 600);
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: pad,
      paddingVertical: rs.md,
      borderBottomWidth: 1,
      borderBottomColor: colors.greyBorder,
    },
    headerTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.textDark,
      marginLeft: rs.md,
      flex: 1,
    },
    scroll: { flex: 1 },
    scrollContent: { flexGrow: 1, alignItems: 'center', paddingBottom: scale(100) },
    scrollColumn: { width: '100%', maxWidth: columnMax, alignSelf: 'center', paddingHorizontal: pad },
    title: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.hero,
      color: colors.textDark,
      marginTop: rs.lg,
      marginBottom: rs.sm + scale(4),
      lineHeight: scale(32),
    },
    subtitle: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.lg,
      color: colors.textLight,
      lineHeight: scale(24),
      marginBottom: rs.xl,
    },
    benefitsCard: {
      backgroundColor: colors.white,
      borderRadius: scale(16),
      padding: rs.lg,
      borderWidth: 1,
      borderColor: colors.greyBorder,
    },
    benefitsTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.textDark,
      marginBottom: scale(20),
    },
    benefitRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.sm + scale(4),
      marginBottom: rs.md,
    },
    benefitText: {
      flex: 1,
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.lg,
      color: colors.textDark,
    },
    footer: {
      padding: rs.lg,
      paddingBottom: scale(32),
      backgroundColor: colors.white,
      borderTopWidth: 1,
      borderTopColor: colors.greyBorder,
    },
    activateBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: scale(10),
      paddingVertical: rs.md,
      backgroundColor: colors.primary,
      borderRadius: scale(12),
    },
    activateBtnText: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.white,
    },
  });
}

export default function SubscriptionScreen({ navigation }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createSubscriptionStyles);

  const benefits = useMemo(
    () => BENEFIT_KEYS.map((key) => t(`subscription.${key}`)),
    [t],
  );

  const handleActivate = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={scale(24)} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('subscription.title')}</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={scale(24)} color={colors.textDark} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.scrollColumn}>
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
            {benefits.map((benefit, i) => (
              <View key={i} style={styles.benefitRow}>
                <Ionicons name="checkmark-circle" size={scale(22)} color={colors.green} />
                <Text style={styles.benefitText}>{benefit}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.activateBtn} onPress={handleActivate}>
          <Text style={styles.activateBtnText}>{t('subscription.activate')}</Text>
          <Ionicons name="arrow-forward" size={scale(20)} color={colors.white} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
