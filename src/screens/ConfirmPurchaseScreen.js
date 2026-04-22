import React from 'react';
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

function createConfirmPurchaseStyles(layout) {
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
    },
    scroll: { flex: 1 },
    scrollContent: { flexGrow: 1, alignItems: 'center', paddingBottom: scale(120) },
    scrollColumn: { width: '100%', maxWidth: columnMax, alignSelf: 'center' },
    sectionTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.md,
      color: colors.textDark,
      marginTop: rs.xl,
      marginBottom: rs.md,
    },
    itemCard: {
      flexDirection: 'row',
      backgroundColor: colors.white,
      borderRadius: scale(16),
      padding: rs.lg,
      borderWidth: 1,
      borderColor: colors.greyBorder,
      gap: rs.md,
    },
    itemIcon: {
      width: scale(48),
      height: scale(48),
      borderRadius: scale(12),
      backgroundColor: colors.primaryLightBg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    itemInfo: { flex: 1 },
    itemTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.textDark,
      marginBottom: scale(4),
    },
    itemDesc: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textLight,
      marginBottom: scale(4),
    },
    docTypes: { flexDirection: 'row', gap: rs.sm, marginBottom: rs.sm },
    docType: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textLight,
    },
    itemPrice: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xxl,
      color: colors.primary,
    },
    summarySection: {
      marginTop: rs.lg,
    },
    summaryRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: rs.sm,
    },
    summaryLabel: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textLight,
    },
    summaryValue: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textDark,
    },
    totalRow: {
      marginTop: rs.sm,
      paddingTop: rs.md,
      borderTopWidth: 1,
      borderTopColor: colors.greyBorder,
    },
    totalLabel: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.textDark,
    },
    totalValue: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.primary,
    },
    paymentCard: {
      backgroundColor: colors.white,
      borderRadius: scale(16),
      padding: rs.lg,
      marginTop: rs.sm,
      borderWidth: 1,
      borderColor: colors.greyBorder,
    },
    paymentRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.md,
      marginBottom: scale(4),
    },
    radioOuter: {
      width: scale(22),
      height: scale(22),
      borderRadius: scale(11),
      borderWidth: 2,
      borderColor: colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    radioInner: {
      width: scale(12),
      height: scale(12),
      borderRadius: scale(6),
      backgroundColor: colors.primary,
    },
    paymentName: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.textDark,
    },
    paymentDesc: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textLight,
      marginBottom: rs.md,
    },
    cardIcons: {
      flexDirection: 'row',
      gap: rs.sm,
      marginBottom: rs.sm,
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
      padding: pad,
      paddingBottom: scale(32),
      backgroundColor: colors.white,
      borderTopWidth: 1,
      borderTopColor: colors.greyBorder,
    },
    totalFooter: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: rs.sm,
    },
    totalFooterLabel: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.lg,
      color: colors.textDark,
    },
    totalFooterValue: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.primary,
    },
    ivaTag: {
      alignSelf: 'flex-start',
      marginBottom: rs.md,
    },
    ivaTagText: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.xs,
      color: colors.textMuted,
    },
    payBtn: {
      paddingVertical: rs.md,
      backgroundColor: colors.primary,
      borderRadius: scale(12),
      alignItems: 'center',
      minHeight: scale(52),
    },
    payBtnText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.lg,
      color: colors.white,
    },
    terms: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.xs,
      color: colors.textMuted,
      textAlign: 'center',
      marginTop: rs.md,
      lineHeight: scale(16),
    },
  });
}

export default function ConfirmPurchaseScreen({ navigation, route }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createConfirmPurchaseStyles);
  const title = route?.params?.title || t('confirmPurchase.defaultTitle');
  const basePrice = route?.params?.price || 15000;
  const iva = Math.round(basePrice * 0.19);
  const total = basePrice + iva;

  const handlePay = () => {
    navigation.replace('PaymentReceipt', {
      total,
      title: t('confirmPurchase.receiptDocTitle'),
      subtitle: t('confirmPurchase.receiptDocSubtitle'),
      folio: '10234',
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={scale(24)} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('confirmPurchase.title')}</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.scrollColumn}>
          <Text style={styles.sectionTitle}>{t('confirmPurchase.orderSummary')}</Text>
          <View style={styles.itemCard}>
            <View style={styles.itemIcon}>
              <Ionicons name="document-text" size={scale(28)} color={colors.primary} />
            </View>
            <View style={styles.itemInfo}>
              <Text style={styles.itemTitle}>{title}</Text>
              <Text style={styles.itemDesc}>{t('confirmPurchase.itemDesc')}</Text>
              <View style={styles.docTypes}>
                <Text style={styles.docType}>PDF</Text>
                <Text style={styles.docType}>Word</Text>
              </View>
              <Text style={styles.itemPrice}>$15.000</Text>
            </View>
          </View>

          <View style={styles.summarySection}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>{t('confirmPurchase.subtotal')}</Text>
              <Text style={styles.summaryValue}>CLP ${basePrice.toLocaleString('es-CL')}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>{t('confirmPurchase.iva')}</Text>
              <Text style={styles.summaryValue}>CLP ${iva.toLocaleString('es-CL')}</Text>
            </View>
            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>{t('confirmPurchase.total')}</Text>
              <Text style={styles.totalValue}>CLP ${total.toLocaleString('es-CL')}</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>{t('confirmPurchase.paymentMethod')}</Text>
          <View style={styles.paymentCard}>
            <View style={styles.paymentRow}>
              <View style={styles.radioOuter}>
                <View style={styles.radioInner} />
              </View>
              <Text style={styles.paymentName}>{t('confirmPurchase.webpay')}</Text>
            </View>
            <Text style={styles.paymentDesc}>{t('confirmPurchase.webpayDesc')}</Text>
            <View style={styles.cardIcons}>
              <Ionicons name="logo-visa" size={scale(28)} color={colors.textMuted} />
              <Ionicons name="logo-mastercard" size={scale(28)} color={colors.textMuted} />
              <Ionicons name="card" size={scale(28)} color={colors.textMuted} />
            </View>
            <View style={styles.secureRow}>
              <Ionicons name="lock-closed" size={scale(16)} color={colors.green} />
              <Text style={styles.secureText}>{t('confirmPurchase.securePay')}</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.totalFooter}>
          <Text style={styles.totalFooterLabel}>{t('confirmPurchase.payFooter')}</Text>
          <Text style={styles.totalFooterValue}>CLP ${total.toLocaleString('es-CL')}</Text>
        </View>
        <View style={styles.ivaTag}>
          <Text style={styles.ivaTagText}>{t('confirmPurchase.ivaIncluded')}</Text>
        </View>
        <TouchableOpacity style={styles.payBtn} onPress={handlePay}>
          <Text style={styles.payBtnText}>{t('confirmPurchase.payNow')}</Text>
        </TouchableOpacity>
        <Text style={styles.terms}>{t('confirmPurchase.terms')}</Text>
      </View>
    </SafeAreaView>
  );
}
