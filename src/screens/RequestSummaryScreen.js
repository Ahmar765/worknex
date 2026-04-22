import React, { useMemo, useState } from 'react';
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
import { colors, scale } from '../constants/theme';
import useResponsiveStyles from '../hooks/useResponsiveStyles';

const darkTheme = {
  background: '#1a1d2e',
  card: '#252836',
  cardAlt: '#2d3142',
  text: '#ffffff',
  textMuted: '#a0aec0',
  accent: '#60a5fa',
  accentBlue: '#3b82f6',
  green: '#34d399',
  border: '#374151',
};

function createRequestSummaryStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  const columnMax = Math.min(layout.width - pad * 2, 600);
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: darkTheme.background,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: pad,
      paddingVertical: rs.lg,
      borderBottomWidth: 1,
      borderBottomColor: darkTheme.border,
    },
    headerTitleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.sm,
      marginLeft: rs.md,
    },
    headerTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: darkTheme.text,
    },
    scroll: { flex: 1 },
    scrollContent: { flexGrow: 1, alignItems: 'center', paddingBottom: scale(40) },
    scrollColumn: { width: '100%', maxWidth: columnMax, alignSelf: 'center' },
    date: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: darkTheme.textMuted,
      marginTop: rs.lg,
      marginBottom: rs.lg,
    },
    dateHighlight: {
      color: darkTheme.accent,
      fontFamily: 'Quicksand_600SemiBold',
    },
    card: {
      backgroundColor: darkTheme.card,
      borderRadius: scale(12),
      padding: rs.lg,
      marginBottom: rs.md,
    },
    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.sm,
      marginBottom: rs.sm,
    },
    sectionTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.md,
      color: darkTheme.text,
    },
    sectionText: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: darkTheme.text,
      lineHeight: scale(22),
    },
    deliverableRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.sm,
      marginBottom: scale(10),
    },
    checkCircle: {
      width: scale(24),
      height: scale(24),
      borderRadius: scale(12),
      backgroundColor: darkTheme.cardAlt,
      alignItems: 'center',
      justifyContent: 'center',
    },
    deliverableText: {
      flex: 1,
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: darkTheme.text,
    },
    dollarIcon: {
      width: scale(28),
      height: scale(28),
      borderRadius: scale(6),
      backgroundColor: 'rgba(96, 165, 250, 0.2)',
      alignItems: 'center',
      justifyContent: 'center',
    },
    dollarSign: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.sm,
      color: darkTheme.accent,
    },
    budgetRow: {
      flexDirection: 'row',
      gap: rs.sm,
      marginTop: rs.sm,
    },
    budgetBox: {
      flex: 1,
      backgroundColor: darkTheme.cardAlt,
      borderRadius: scale(10),
      padding: rs.md,
    },
    budgetLabel: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.xs,
      color: darkTheme.textMuted,
      marginBottom: rs.sm,
    },
    budgetValue: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: darkTheme.text,
    },
    disclaimer: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: rs.sm,
      backgroundColor: '#1e3a5f',
      borderRadius: scale(12),
      padding: rs.lg,
      marginBottom: rs.lg,
    },
    disclaimerText: {
      flex: 1,
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: darkTheme.text,
      lineHeight: scale(22),
    },
    footerContent: {
      marginTop: rs.sm,
    },
    checkboxRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.sm,
      marginBottom: rs.lg,
    },
    checkbox: {
      width: scale(24),
      height: scale(24),
      borderRadius: scale(6),
      borderWidth: 2,
      borderColor: darkTheme.textMuted,
      alignItems: 'center',
      justifyContent: 'center',
    },
    checkboxChecked: {
      backgroundColor: darkTheme.accent,
      borderColor: darkTheme.accent,
    },
    checkboxLabel: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: darkTheme.textMuted,
    },
    publishButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: rs.sm,
      paddingVertical: rs.md,
      backgroundColor: colors.primary,
      borderRadius: scale(12),
    },
    publishButtonText: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.md,
      color: '#ffffff',
    },
    buttonDisabled: {
      opacity: 0.5,
    },
  });
}

export default function RequestSummaryScreen({ navigation, route }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createRequestSummaryStyles);
  const [confirmed, setConfirmed] = useState(false);
  const params = route?.params || {};

  const sampleDeliverables = useMemo(
    () => [t('requestSummary.sampleD1'), t('requestSummary.sampleD2'), t('requestSummary.sampleD3')],
    [t],
  );

  const objective = params.objective || t('requestSummary.sampleObjective');
  const deliverables = params.deliverables?.length ? params.deliverables : sampleDeliverables;

  const handlePublish = () => {
    if (!confirmed) return;
    navigation.navigate('RequestSuccess');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={scale(24)} color={darkTheme.text} />
        </TouchableOpacity>
        <View style={styles.headerTitleRow}>
          <Ionicons name="sparkles" size={scale(22)} color={darkTheme.accent} />
          <Text style={styles.headerTitle}>{t('requestSummary.title')}</Text>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.scrollColumn}>
          <Text style={styles.date}>
            {t('requestSummary.reviewedOn')}{' '}
            <Text style={styles.dateHighlight}>{t('requestSummary.reviewedDate')}</Text>
          </Text>

          <View style={styles.card}>
            <View style={styles.sectionHeader}>
              <Ionicons name="flag" size={scale(20)} color={darkTheme.accent} />
              <Text style={styles.sectionTitle}>{t('requestSummary.objectiveTitle')}</Text>
            </View>
            <Text style={styles.sectionText}>{objective}</Text>
          </View>

          <View style={styles.card}>
            <Text style={[styles.sectionTitle, { marginBottom: scale(12) }]}>{t('requestSummary.scopeTitle')}</Text>
            {deliverables.map((item, i) => (
              <View key={i} style={styles.deliverableRow}>
                <View style={styles.checkCircle}>
                  <Ionicons name="checkmark" size={scale(14)} color={darkTheme.green} />
                </View>
                <Text style={styles.deliverableText}>{item}</Text>
              </View>
            ))}
          </View>

          <View style={styles.card}>
            <View style={[styles.sectionHeader, { marginBottom: 0 }]}>
              <View style={styles.dollarIcon}>
                <Text style={styles.dollarSign}>$</Text>
              </View>
              <Text style={[styles.sectionTitle, { marginBottom: 0 }]}>{t('requestSummary.budgetTitle')}</Text>
            </View>
            <View style={styles.budgetRow}>
              <View style={styles.budgetBox}>
                <Text style={styles.budgetLabel}>{t('requestSummary.clpLabel')}</Text>
                <Text style={styles.budgetValue}>{t('requestSummary.budgetClp')}</Text>
              </View>
              <View style={styles.budgetBox}>
                <Text style={styles.budgetLabel}>{t('requestSummary.ufLabel')}</Text>
                <Text style={styles.budgetValue}>{t('requestSummary.budgetUf')}</Text>
              </View>
            </View>
          </View>

          <View style={styles.disclaimer}>
            <Ionicons name="hardware-chip" size={scale(24)} color={darkTheme.accent} />
            <Text style={styles.disclaimerText}>{t('requestSummary.disclaimer')}</Text>
          </View>

          <View style={styles.footerContent}>
            <TouchableOpacity
              style={styles.checkboxRow}
              onPress={() => setConfirmed(!confirmed)}
            >
              <View style={[styles.checkbox, confirmed && styles.checkboxChecked]}>
                {confirmed && <Ionicons name="checkmark" size={scale(14)} color={darkTheme.background} />}
              </View>
              <Text style={styles.checkboxLabel}>{t('requestSummary.checkbox')}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.publishButton, !confirmed && styles.buttonDisabled]}
              onPress={handlePublish}
              disabled={!confirmed}
            >
              <Ionicons name="create" size={scale(20)} color="#ffffff" />
              <Text style={styles.publishButtonText}>{t('requestSummary.publish')}</Text>
              <Ionicons name="arrow-forward" size={scale(20)} color="#ffffff" />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
