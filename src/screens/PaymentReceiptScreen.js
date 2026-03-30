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

const DETAILS = [
  { icon: 'calendar-outline', label: 'Fecha', value: '24 Oct, 2023 - 14:30' },
  { icon: 'business-outline', label: 'Emisor', main: 'WorkNex SpA', sub: '76.123.456-7' },
  { icon: 'person-outline', label: 'Receptor', main: 'Juan Pérez', sub: '12.345.678-9' },
  { icon: 'card-outline', label: 'Método', main: 'Crédito **** 4242', showCardIcon: true },
];

export default function PaymentReceiptScreen({ navigation, route }) {
  const total = route?.params?.total || 15990;
  const title = route?.params?.title || 'Plantilla Contrato Plazo Fijo';
  const subtitle = route?.params?.subtitle || 'Documento Legal .docx';
  const folio = route?.params?.folio || '10234';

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
            <Ionicons name="close" size={28} color={colors.white} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Comprobante de Pago</Text>
          <View style={styles.headerSpacer} />
        </View>
        <View style={styles.progressBar} />

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.contentCard}>
            {/* Payment Summary */}
            <View style={styles.summarySection}>
              <View style={styles.receiptIcon}>
                <Ionicons name="document-text" size={scale(40)} color={colors.primary} />
              </View>
              <View style={styles.statusBadge}>
                <Ionicons name="checkmark-circle" size={scale(20)} color={colors.green} />
                <Text style={styles.statusText}>DTE Recibido SII</Text>
              </View>
              <View style={styles.amountRow}>
                <Text style={styles.amount}>${total.toLocaleString('es-CL')}</Text>
                <Text style={styles.currency}>CLP</Text>
              </View>
              <Text style={styles.folio}>Folio #{folio}</Text>
            </View>

            {/* Transaction Details */}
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
                          <Ionicons name="card" size={scale(18)} color={colors.textMuted} style={{ marginRight: 4 }} />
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

            {/* Purchase Details */}
            <Text style={styles.sectionTitle}>Detalle de la compra</Text>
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

            <Text style={styles.verifyText}>
              Documento generado electrónicamente. La validez de este documento puede ser
              verificada en el sitio web del SII utilizando el folio indicado.
            </Text>

            <View style={styles.secureRow}>
              <Ionicons name="shield-checkmark-outline" size={scale(18)} color={colors.textMuted} />
              <Text style={styles.secureText}>Transacción segura procesada por</Text>
            </View>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.shareBtn}>
            <Ionicons name="share-outline" size={scale(22)} color={colors.textDark} />
            <Text style={styles.shareBtnText}>Compartir</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.downloadBtn}>
            <Ionicons name="download-outline" size={scale(22)} color={colors.white} />
            <Text style={styles.downloadBtnText}>Descargar PDF</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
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
    paddingHorizontal: rspacing.screen,
    paddingTop: rspacing.md,
    paddingBottom: rspacing.sm,
  },
  closeBtn: { padding: 4 },
  headerTitle: {
    flex: 1,
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.xl,
    color: colors.white,
    textAlign: 'center',
  },
  headerSpacer: { width: 36 },
  progressBar: {
    width: '33%',
    height: 3,
    backgroundColor: colors.primaryLight,
    borderRadius: 2,
    marginLeft: rspacing.screen,
    marginBottom: rspacing.md,
  },
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: rspacing.screen,
    paddingBottom: scale(100),
  },
  contentCard: {
    backgroundColor: colors.white,
    borderRadius: scale(20),
    padding: rspacing.xl,
    overflow: 'hidden',
  },
  summarySection: {
    alignItems: 'center',
    paddingVertical: rspacing.xl,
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
    marginBottom: rspacing.md,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: rspacing.xs,
    backgroundColor: '#D4EDDA',
    paddingHorizontal: rspacing.md,
    paddingVertical: rspacing.xs,
    borderRadius: scale(8),
    marginBottom: rspacing.lg,
  },
  statusText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.sm,
    color: colors.green,
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: rspacing.xs,
    marginBottom: 4,
  },
  amount: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: scale(32),
    color: colors.textDark,
  },
  currency: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.md,
    color: colors.textLight,
  },
  folio: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textMuted,
  },
  detailsSection: {
    paddingVertical: rspacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.greyBorder,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: rspacing.sm,
    gap: rspacing.md,
  },
  detailIcon: {
    width: scale(32),
    alignItems: 'center',
  },
  detailContent: { flex: 1 },
  detailLabel: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.xs,
    color: colors.textMuted,
    marginBottom: 2,
  },
  detailValue: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.textDark,
  },
  detailMainRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailMain: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.md,
    color: colors.textDark,
  },
  detailSub: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textMuted,
    marginTop: 2,
  },
  sectionTitle: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textMuted,
    marginTop: rspacing.lg,
    marginBottom: rspacing.sm,
  },
  purchaseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: rspacing.md,
    marginBottom: rspacing.lg,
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
    fontSize: rfonts.md,
    color: colors.textDark,
  },
  purchaseSubtitle: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textLight,
    marginTop: 2,
  },
  purchasePrice: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.lg,
    color: colors.textDark,
  },
  verifyText: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.xs,
    color: colors.textMuted,
    lineHeight: scale(18),
    marginBottom: rspacing.lg,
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
    flexDirection: 'row',
    gap: rspacing.md,
    padding: rspacing.screen,
    paddingBottom: scale(32),
    paddingTop: rspacing.md,
  },
  shareBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: rspacing.sm,
    paddingVertical: rspacing.md,
    borderRadius: scale(12),
    backgroundColor: colors.greyBorder,
  },
  shareBtnText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.textDark,
  },
  downloadBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: rspacing.sm,
    paddingVertical: rspacing.md,
    borderRadius: scale(12),
    backgroundColor: colors.primary,
  },
  downloadBtnText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.white,
  },
});
