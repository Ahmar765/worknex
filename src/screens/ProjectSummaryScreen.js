import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Pressable,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ActionButton from '../components/ActionButton';
import { colors, scale } from '../constants/theme';
import useResponsiveStyles from '../hooks/useResponsiveStyles';

function createProjectSummaryStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  const columnMax = Math.min(layout.width - pad * 2, 600);
  return StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'flex-end',
    },
    backdrop: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modal: {
      backgroundColor: colors.white,
      borderTopLeftRadius: scale(24),
      borderTopRightRadius: scale(24),
      width: '100%',
      maxHeight: '85%',
      shadowColor: colors.black,
      shadowOffset: { width: 0, height: scale(-4) },
      shadowOpacity: 0.15,
      shadowRadius: scale(12),
      elevation: 8,
    },
    dragHandle: {
      width: scale(40),
      height: scale(4),
      borderRadius: scale(2),
      backgroundColor: colors.greyLight,
      alignSelf: 'center',
      marginTop: rs.sm + scale(4),
      marginBottom: rs.sm,
    },
    header: {
      paddingHorizontal: pad,
      paddingVertical: scale(20),
      borderBottomWidth: 1,
      borderBottomColor: colors.greyBorder,
    },
    headerTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.textDark,
      textAlign: 'center',
    },
    scroll: { flex: 1 },
    scrollContent: {
      flexGrow: 1,
      alignItems: 'center',
      paddingVertical: rs.lg,
    },
    scrollColumn: { width: '100%', maxWidth: columnMax, alignSelf: 'center', paddingHorizontal: rs.lg },
    sectionTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.md,
      color: colors.textDark,
      marginBottom: rs.sm + scale(4),
    },
    deliverablesRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: rs.sm,
      marginBottom: rs.lg,
    },
    deliverableTag: {
      paddingHorizontal: scale(14),
      paddingVertical: rs.sm,
      borderRadius: scale(20),
      backgroundColor: colors.greyBorder,
    },
    deliverableText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: scale(13),
      color: colors.textDark,
    },
    summarySection: {
      marginBottom: scale(20),
    },
    summaryRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: rs.sm + scale(4),
    },
    summaryLabel: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textLight,
    },
    summaryLabelRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: scale(6),
    },
    summaryValue: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textDark,
    },
    summaryValueGreen: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.green,
    },
    totalRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: rs.md,
      borderTopWidth: 1,
      borderTopColor: colors.greyBorder,
      marginBottom: rs.sm + scale(4),
    },
    totalLabel: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.textDark,
    },
    totalValue: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.primary,
    },
    guaranteeBanner: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: rs.sm + scale(4),
      backgroundColor: colors.greyBorder,
      borderRadius: scale(12),
      padding: rs.md,
      marginTop: rs.sm,
    },
    guaranteeText: {
      flex: 1,
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textLight,
      lineHeight: scale(18),
    },
    guaranteeBold: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.sm,
      color: colors.primary,
    },
    footer: {
      padding: rs.lg,
      paddingTop: rs.md,
      paddingBottom: Platform.OS === 'ios' ? scale(34) : rs.lg,
      borderTopWidth: 1,
      borderTopColor: colors.greyBorder,
    },
    cancelBtn: {
      alignItems: 'center',
      paddingVertical: rs.md,
      marginTop: rs.sm,
    },
    cancelText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textDark,
    },
  });
}

export default function ProjectSummaryScreen({ navigation }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createProjectSummaryStyles);

  const deliverables = useMemo(
    () => [t('projectSummary.d1'), t('projectSummary.d2'), t('projectSummary.d3')],
    [t],
  );

  const handleConfirm = () => {
    navigation.navigate('ServiceOrder', { orderId: 'WX-9821' });
  };

  return (
    <View style={styles.container}>
      <Pressable style={styles.backdrop} onPress={() => navigation.goBack()} />
      <View style={styles.modal}>
        <View style={styles.dragHandle} />
        <View style={styles.header}>
          <Text style={styles.headerTitle}>{t('projectSummary.title')}</Text>
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.scrollColumn}>
            <Text style={styles.sectionTitle}>{t('projectSummary.deliverablesTitle')}</Text>
            <View style={styles.deliverablesRow}>
              {deliverables.map((d, i) => (
                <View key={i} style={styles.deliverableTag}>
                  <Text style={styles.deliverableText}>{d}</Text>
                </View>
              ))}
            </View>

            <View style={styles.summarySection}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>{t('projectSummary.agreedAmount')}</Text>
                <Text style={styles.summaryValue}>$500.00 USD</Text>
              </View>
              <View style={styles.summaryRow}>
                <View style={styles.summaryLabelRow}>
                  <Text style={styles.summaryLabel}>{t('projectSummary.feeLabel')}</Text>
                  <TouchableOpacity>
                    <Ionicons name="information-circle-outline" size={scale(18)} color={colors.textMuted} />
                  </TouchableOpacity>
                </View>
                <Text style={styles.summaryValue}>$25.00 USD</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>{t('projectSummary.paymentProtection')}</Text>
                <Text style={styles.summaryValueGreen}>{t('projectSummary.included')}</Text>
              </View>
            </View>

            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>{t('projectSummary.totalPay')}</Text>
              <Text style={styles.totalValue}>$525.00 USD</Text>
            </View>

            <View style={styles.guaranteeBanner}>
              <Ionicons name="shield-checkmark" size={scale(24)} color={colors.primary} />
              <Text style={styles.guaranteeText}>
                {t('projectSummary.guarantee')}{' '}
                <Text style={styles.guaranteeBold}>{t('projectSummary.guaranteeBold')}</Text>.
              </Text>
            </View>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <ActionButton title={t('projectSummary.confirm')} onPress={handleConfirm} />
          <TouchableOpacity style={styles.cancelBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.cancelText}>{t('projectSummary.cancel')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
