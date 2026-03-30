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

export default function ConfirmPurchaseScreen({ navigation, route }) {
  const title = route?.params?.title || 'Contrato de Trabajo';
  const basePrice = route?.params?.price || 15000;
  const iva = Math.round(basePrice * 0.19);
  const total = basePrice + iva;

  const handlePay = () => {
    navigation.replace('PaymentReceipt', {
      total,
      title: 'Plantilla Contrato Plazo Fijo',
      subtitle: 'Documento Legal .docx',
      folio: '10234',
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Confirmar Compra</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionTitle}>Resumen del Pedido</Text>
        <View style={styles.itemCard}>
          <View style={styles.itemIcon}>
            <Ionicons name="document-text" size={scale(28)} color={colors.primary} />
          </View>
          <View style={styles.itemInfo}>
            <Text style={styles.itemTitle}>{title}</Text>
            <Text style={styles.itemDesc}>Indefinido • Plantilla Editable</Text>
            <View style={styles.docTypes}>
              <Text style={styles.docType}>PDF</Text>
              <Text style={styles.docType}>Word</Text>
            </View>
            <Text style={styles.itemPrice}>$15.000</Text>
          </View>
        </View>

        <View style={styles.summarySection}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>CLP ${basePrice.toLocaleString('es-CL')}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>IVA (19%)</Text>
            <Text style={styles.summaryValue}>CLP ${iva.toLocaleString('es-CL')}</Text>
          </View>
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>CLP ${total.toLocaleString('es-CL')}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Método de Pago</Text>
        <View style={styles.paymentCard}>
          <View style={styles.paymentRow}>
            <View style={styles.radioOuter}>
              <View style={styles.radioInner} />
            </View>
            <Text style={styles.paymentName}>Webpay Plus</Text>
          </View>
          <Text style={styles.paymentDesc}>Redcompra, Crédito y Prepago</Text>
          <View style={styles.cardIcons}>
            <Ionicons name="logo-visa" size={28} color={colors.textMuted} />
            <Ionicons name="logo-mastercard" size={28} color={colors.textMuted} />
            <Ionicons name="card" size={28} color={colors.textMuted} />
          </View>
          <View style={styles.secureRow}>
            <Ionicons name="lock-closed" size={16} color={colors.green} />
            <Text style={styles.secureText}>
              Tus pagos se procesan de forma 100% segura
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.totalFooter}>
          <Text style={styles.totalFooterLabel}>Total a pagar</Text>
          <Text style={styles.totalFooterValue}>CLP ${total.toLocaleString('es-CL')}</Text>
        </View>
        <View style={styles.ivaTag}>
          <Text style={styles.ivaTagText}>IVA Incluido</Text>
        </View>
        <TouchableOpacity style={styles.payBtn} onPress={handlePay}>
          <Text style={styles.payBtnText}>Pagar Ahora →</Text>
        </TouchableOpacity>
        <Text style={styles.terms}>
          Al confirmar, aceptas nuestros Términos y Condiciones y la Política de Privacidad.
        </Text>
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
    paddingVertical: rspacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.greyBorder,
  },
  headerTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.xl,
    color: colors.textDark,
    marginLeft: rspacing.md,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: rspacing.screen, paddingBottom: scale(120) },
  sectionTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.md,
    color: colors.textDark,
    marginTop: rspacing.xl,
    marginBottom: rspacing.md,
  },
  itemCard: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: scale(16),
    padding: rspacing.lg,
    borderWidth: 1,
    borderColor: colors.greyBorder,
    gap: rspacing.md,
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
    fontSize: rfonts.lg,
    color: colors.textDark,
    marginBottom: 4,
  },
  itemDesc: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textLight,
    marginBottom: 4,
  },
  docTypes: { flexDirection: 'row', gap: rspacing.sm, marginBottom: rspacing.sm },
  docType: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textLight,
  },
  itemPrice: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.xxl,
    color: colors.primary,
  },
  summarySection: {
    marginTop: rspacing.lg,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: rspacing.sm,
  },
  summaryLabel: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.md,
    color: colors.textLight,
  },
  summaryValue: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.textDark,
  },
  totalRow: {
    marginTop: rspacing.sm,
    paddingTop: rspacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.greyBorder,
  },
  totalLabel: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.lg,
    color: colors.textDark,
  },
  totalValue: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.lg,
    color: colors.primary,
  },
  paymentCard: {
    backgroundColor: colors.white,
    borderRadius: scale(16),
    padding: rspacing.lg,
    marginTop: rspacing.sm,
    borderWidth: 1,
    borderColor: colors.greyBorder,
  },
  paymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: rspacing.md,
    marginBottom: 4,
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
    fontSize: rfonts.lg,
    color: colors.textDark,
  },
  paymentDesc: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textLight,
    marginBottom: rspacing.md,
  },
  cardIcons: {
    flexDirection: 'row',
    gap: rspacing.sm,
    marginBottom: rspacing.sm,
  },
  secureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: rspacing.xs,
  },
  secureText: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.xs,
    color: colors.textMuted,
  },
  footer: {
    padding: rspacing.screen,
    paddingBottom: scale(32),
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.greyBorder,
  },
  totalFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: rspacing.sm,
  },
  totalFooterLabel: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.lg,
    color: colors.textDark,
  },
  totalFooterValue: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.xl,
    color: colors.primary,
  },
  ivaTag: {
    alignSelf: 'flex-start',
    marginBottom: rspacing.md,
  },
  ivaTagText: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.xs,
    color: colors.textMuted,
  },
  payBtn: {
    paddingVertical: rspacing.md,
    backgroundColor: colors.primary,
    borderRadius: scale(12),
    alignItems: 'center',
    minHeight: scale(52),
  },
  payBtnText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.lg,
    color: colors.white,
  },
  terms: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.xs,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: rspacing.md,
    lineHeight: scale(16),
  },
});
