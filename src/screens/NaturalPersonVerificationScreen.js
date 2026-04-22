import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ActionButton from '../components/ActionButton';
import { colors, scale } from '../constants/theme';
import useResponsiveStyles from '../hooks/useResponsiveStyles';

function createNaturalPersonVerificationStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  const columnMax = Math.min(layout.width - pad * 2, 600);
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: pad,
      paddingVertical: rs.lg,
      borderBottomWidth: 1,
      borderBottomColor: colors.greyBorder,
    },
    headerTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.textDark,
      marginLeft: rs.md,
    },
    content: {
      flex: 1,
    },
    contentContainer: {
      flexGrow: 1,
      alignItems: 'center',
      paddingTop: rs.lg,
      paddingBottom: scale(40),
    },
    scrollColumn: { width: '100%', maxWidth: columnMax, alignSelf: 'center' },
    title: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xxl,
      color: colors.textDark,
      marginBottom: rs.sm,
    },
    subtitle: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textLight,
      lineHeight: scale(24),
      marginBottom: rs.lg,
    },
    progressSection: {
      marginBottom: rs.lg,
    },
    progressBar: {
      height: scale(6),
      backgroundColor: colors.greyBorder,
      borderRadius: scale(3),
      marginBottom: rs.sm,
      overflow: 'hidden',
    },
    progressFill: {
      width: '33%',
      height: '100%',
      backgroundColor: colors.primary,
      borderRadius: scale(3),
    },
    progressText: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textMuted,
    },
    stepCard: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: colors.white,
      borderRadius: scale(12),
      padding: rs.md,
      marginBottom: rs.sm,
      borderWidth: 1,
      borderColor: colors.greyBorder,
    },
    stepLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    stepIcon: {
      width: scale(48),
      height: scale(48),
      borderRadius: scale(24),
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: rs.md,
    },
    stepIconCompleted: {
      backgroundColor: colors.green,
    },
    stepIconPending: {
      backgroundColor: colors.greyLight,
    },
    stepText: {
      flex: 1,
    },
    stepTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.md,
      color: colors.textDark,
      marginBottom: scale(2),
    },
    optionalText: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textMuted,
    },
    stepSubtitle: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.xs,
      color: colors.textLight,
      marginBottom: scale(2),
    },
    stepStatus: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.xs,
    },
    stepStatusCompleted: {
      color: colors.green,
    },
    stepStatusPending: {
      color: colors.textMuted,
    },
    submitButton: {
      width: '100%',
      marginTop: rs.lg,
      marginBottom: rs.md,
    },
    securityNote: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.xs,
      color: colors.textMuted,
      textAlign: 'center',
    },
  });
}

export default function NaturalPersonVerificationScreen({ navigation, route }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createNaturalPersonVerificationStyles);
  const STEPS = useMemo(
    () => [
      {
        id: 'id',
        title: t('verificationNatural.idCard'),
        status: 'completed',
        icon: 'id-card-outline',
      },
      {
        id: 'selfie',
        title: t('verificationNatural.selfie'),
        subtitle: t('verificationNatural.selfieSub'),
        status: 'pending',
        icon: 'camera-outline',
      },
      {
        id: 'rut',
        title: t('verificationNatural.rutOptional'),
        status: 'pending',
        icon: 'business-outline',
        optional: true,
      },
    ],
    [t],
  );
  const role = route?.params?.role || 'request';
  const selectedId = route?.params?.selectedId || 'natural';
  const mode = role === 'offer' && selectedId === 'natural' ? 'provider' : 'client';

  const handleSubmit = () => {
    navigation.replace('ValidationInProgress', { mode });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={scale(24)} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('verificationNatural.headerTitle')}</Text>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.scrollColumn}>
          <Text style={styles.title}>{t('verificationNatural.title')}</Text>
          <Text style={styles.subtitle}>{t('verificationNatural.subtitle')}</Text>

          <View style={styles.progressSection}>
            <View style={styles.progressBar}>
              <View style={styles.progressFill} />
            </View>
            <Text style={styles.progressText}>{t('verificationNatural.progress')}</Text>
          </View>

          {STEPS.map((step) => (
            <TouchableOpacity
              key={step.id}
              style={styles.stepCard}
              activeOpacity={0.8}
            >
              <View style={styles.stepLeft}>
                <View
                  style={[
                    styles.stepIcon,
                    step.status === 'completed'
                      ? styles.stepIconCompleted
                      : styles.stepIconPending,
                  ]}
                >
                  {step.status === 'completed' ? (
                    <Ionicons name="checkmark" size={scale(24)} color={colors.white} />
                  ) : (
                    <Ionicons
                      name={step.icon}
                      size={scale(24)}
                      color={colors.textMuted}
                    />
                  )}
                </View>
                <View style={styles.stepText}>
                  <Text style={styles.stepTitle}>
                    {step.title}
                    {step.optional && (
                      <Text style={styles.optionalText}> ({t('common.optional')})</Text>
                    )}
                  </Text>
                  {step.subtitle && (
                    <Text style={styles.stepSubtitle}>{step.subtitle}</Text>
                  )}
                  <Text
                    style={[
                      styles.stepStatus,
                      step.status === 'completed'
                        ? styles.stepStatusCompleted
                        : styles.stepStatusPending,
                    ]}
                  >
                    {step.status === 'completed'
                      ? t('verificationNatural.stepCompleted')
                      : t('verificationNatural.stepPending')}
                  </Text>
                </View>
              </View>
              {step.status === 'pending' && (
                <Ionicons name="chevron-forward" size={scale(20)} color={colors.textMuted} />
              )}
            </TouchableOpacity>
          ))}

          <ActionButton
            title={t('verificationNatural.submit')}
            onPress={handleSubmit}
            style={styles.submitButton}
          />

          <Text style={styles.securityNote}>{t('common.securityNote')}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
