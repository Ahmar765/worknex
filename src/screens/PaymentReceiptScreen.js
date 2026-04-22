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
import { colors, scale } from '../constants/theme';
import useResponsiveStyles from '../hooks/useResponsiveStyles';

function createPaymentReceiptStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  const columnMax = Math.min(layout.width - pad * 2, 600);
  return StyleSheet.create({
    wrapper: {
      flex: 1,
      backgroundColor: '#4A4A4A',
    },
    container: {
      flex: 1,
      backgroundColor: 'transparent',
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: pad,
      paddingTop: rs.md,
      paddingBottom: rs.sm,
    },
    closeBtn: { padding: scale(4) },
    headerTitle: {
      flex: 1,
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.white,
      textAlign: 'center',
    },
    headerSpacer: { width: scale(36) },
    progressBar: {
      width: '33%',
      height: scale(3),
      backgroundColor: colors.primaryLight,
      borderRadius: scale(2),
      marginLeft: pad,
      marginBottom: rs.md,
    },
    scroll: { flex: 1 },
    scrollContent: {
      flexGrow: 1,
      alignItems: 'center',
      paddingBottom: scale(100),
    },
    scrollColumn: { width: '100%', maxWidth: columnMax, alignSelf: 'center' },
    contentCard: {
      backgroundColor: colors.white,
      borderRadius: scale(20),
      padding: rs.xl,
      overflow: 'hidden',
    },
    summarySection: {
      alignItems: 'center',
      paddingVertical: rs.xl,
      borderBottomWidth: 1,
      borderBottomColor: colors.greyBorder,
    },
    receiptIcon: {
      width: scale(72),
      height: scale(72),
      borderRadius: scale(36),
      backgroundColor: colors.primaryLightBg,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: rs.md,
    },
    statusBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.xs,
      backgroundColor: '#D4EDDA',
      paddingHorizontal: rs.md,
      paddingVertical: rs.xs,
      borderRadius: scale(8),
      marginBottom: rs.lg,
    },
    statusText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.sm,
      color: colors.green,
    },
    amountRow: {
      flexDirection: 'row',
      alignItems: 'baseline',
      gap: rs.xs,
      marginBottom: scale(4),
    },
    amount: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: scale(32),
      color: colors.textDark,
    },
    currency: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textLight,
    },
    folio: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textMuted,
    },
    detailsSection: {
      paddingVertical: rs.lg,
      borderBottomWidth: 1,
      borderBottomColor: colors.greyBorder,
    },
    detailRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      paddingVertical: rs.sm,
      gap: rs.md,
    },
    detailIcon: {
      width: scale(32),
      alignItems: 'center',
    },
    detailContent: { flex: 1 },
    detailLabel: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.xs,
      color: colors.textMuted,
      marginBottom: scale(2),
    },
    detailValue: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textDark,
    },
    detailMainRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    detailMain: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.md,
      color: colors.textDark,
    },
    detailSub: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textMuted,
      marginTop: scale(2),
    },
    sectionTitle: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textMuted,
      marginTop: rs.lg,
      marginBottom: rs.sm,
    },
    purchaseRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.md,
      marginBottom: rs.lg,
    },
    purchaseIcon: {
      width: scale(44),
      height: scale(44),
      borderRadius: scale(12),
      backgroundColor: colors.primaryLightBg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    purchaseInfo: { flex: 1 },
    purchaseTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.md,
      color: colors.textDark,
    },
    purchaseSubtitle: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textLight,
      marginTop: scale(2),
    },
    purchasePrice: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.textDark,
    },
    verifyText: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.xs,
      color: colors.textMuted,
      lineHeight: scale(18),
      marginBottom: rs.lg,
    },
    secureRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.xs,
    },
    secureText: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.xs,
      color: colors.textMuted,
    },
    footer: {
      flexDirection: 'row',
      gap: rs.md,
      padding: pad,
      paddingBottom: scale(32),
      paddingTop: rs.md,
    },
    shareBtn: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: rs.sm,
      paddingVertical: rs.md,
      borderRadius: scale(12),
      backgroundColor: colors.greyBorder,
    },
    shareBtnText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textDark,
    },
    downloadBtn: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: rs.sm,
      paddingVertical: rs.md,
      borderRadius: scale(12),
      backgroundColor: colors.primary,
    },
    downloadBtnText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.white,
    },
  });
}

export default function PaymentReceiptScreen({ navigation, route }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createPaymentReceiptStyles);
  const total = route?.params?.total || 15990;
  const title = route?.params?.title || t('confirmPurchase.receiptDocTitle');
  const subtitle = route?.params?.subtitle || t('confirmPurchase.receiptDocSubtitle');
  const folio = route?.params?.folio || '10234';

  const DETAILS = useMemo(
    () => [
      { icon: 'calendar-outline', label: t('paymentReceipt.labelDate'), value: '24 Oct, 2023 - 14:30' },
      { icon: 'business-outline', label: t('paymentReceipt.labelIssuer'), main: t('paymentReceipt.issuerName'), sub: '76.123.456-7' },
      { icon: 'person-outline', label: t('paymentReceipt.labelReceiver'), main: 'Juan Pérez', sub: '12.345.678-9' },
      { icon: 'card-outline', label: t('paymentReceipt.labelMethod'), main: t('paymentReceipt.creditMask'), showCardIcon: true },
    ],
    [t],
  );

  const handleClose = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('DashboardTabs');
    }
  };

  return (
    <View style={styles.wrapper}>
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleClose} style={styles.closeBtn}>
            <Ionicons name="close" size={scale(28)} color={colors.white} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{t('paymentReceipt.title')}</Text>
          <View style={styles.headerSpacer} />
        </View>
        <View style={styles.progressBar} />

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.scrollColumn}>
            <View style={styles.contentCard}>
              <View style={styles.summarySection}>
                <View style={styles.receiptIcon}>
                  <Ionicons name="document-text" size={scale(40)} color={colors.primary} />
                </View>
                <View style={styles.statusBadge}>
                  <Ionicons name="checkmark-circle" size={scale(20)} color={colors.green} />
                  <Text style={styles.statusText}>{t('paymentReceipt.dteReceived')}</Text>
                </View>
                <View style={styles.amountRow}>
                  <Text style={styles.amount}>${total.toLocaleString('es-CL')}</Text>
                  <Text style={styles.currency}>CLP</Text>
                </View>
                <Text style={styles.folio}>{t('paymentReceipt.folio', { folio })}</Text>
              </View>

              <View style={styles.detailsSection}>
                {DETAILS.map((item, i) => (
                  <View key={i} style={styles.detailRow}>
                    <View style={styles.detailIcon}>
                      <Ionicons name={item.icon} size={scale(22)} color={colors.textMuted} />
                    </View>
                    <View style={styles.detailContent}>
                      <Text style={styles.detailLabel}>{item.label}</Text>
                      {item.value ? (
                        <Text style={styles.detailValue}>{item.value}</Text>
                      ) : (
                        <View style={styles.detailMainRow}>
                          {item.showCardIcon && (
                            <Ionicons name="card" size={scale(18)} color={colors.textMuted} style={{ marginRight: scale(4) }} />
                          )}
                          <View>
                            <Text style={styles.detailMain}>{item.main}</Text>
                            {item.sub && (
                              <Text style={styles.detailSub}>{item.sub}</Text>
                            )}
                          </View>
                        </View>
                      )}
                    </View>
                  </View>
                ))}
              </View>

              <Text style={styles.sectionTitle}>{t('paymentReceipt.detailPurchase')}</Text>
              <View style={styles.purchaseRow}>
                <View style={styles.purchaseIcon}>
                  <Ionicons name="document-text" size={scale(24)} color={colors.primary} />
                </View>
                <View style={styles.purchaseInfo}>
                  <Text style={styles.purchaseTitle}>{title}</Text>
                  <Text style={styles.purchaseSubtitle}>{subtitle}</Text>
                </View>
                <Text style={styles.purchasePrice}>${total.toLocaleString('es-CL')}</Text>
              </View>

              <Text style={styles.verifyText}>{t('paymentReceipt.verifyText')}</Text>

              <View style={styles.secureRow}>
                <Ionicons name="shield-checkmark-outline" size={scale(18)} color={colors.textMuted} />
                <Text style={styles.secureText}>{t('paymentReceipt.secureProcessed')}</Text>
              </View>
            </View>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.shareBtn}>
            <Ionicons name="share-outline" size={scale(22)} color={colors.textDark} />
            <Text style={styles.shareBtnText}>{t('paymentReceipt.share')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.downloadBtn}>
            <Ionicons name="download-outline" size={scale(22)} color={colors.white} />
            <Text style={styles.downloadBtnText}>{t('paymentReceipt.downloadPdf')}</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}
