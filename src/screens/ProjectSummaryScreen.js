import React from 'react';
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
import { colors, rspacing, rfonts, scale } from '../constants/theme';

const DELIVERABLES = ['Diseño UX/UI', 'Prototipo interactivo', '2 Revisiones'];

export default function ProjectSummaryScreen({ navigation }) {
  const handleConfirm = () => {
    navigation.navigate('ServiceOrder', { orderId: 'WX-9821' });
  };

  return (
    <View style={styles.container}>
      <Pressable style={styles.backdrop} onPress={() => navigation.goBack()} />
      <View style={styles.modal}>
        <View style={styles.dragHandle} />
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Resumen del Proyecto</Text>
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.sectionTitle}>Entregables incluidos:</Text>
          <View style={styles.deliverablesRow}>
            {DELIVERABLES.map((d, i) => (
              <View key={i} style={styles.deliverableTag}>
                <Text style={styles.deliverableText}>{d}</Text>
              </View>
            ))}
          </View>

          <View style={styles.summarySection}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Monto Acordado</Text>
                <Text style={styles.summaryValue}>$500.00 USD</Text>
              </View>
              <View style={styles.summaryRow}>
                <View style={styles.summaryLabelRow}>
                  <Text style={styles.summaryLabel}>Tarifa WORKNEX (5%)</Text>
                  <TouchableOpacity>
                    <Ionicons name="information-circle-outline" size={18} color={colors.textMuted} />
                  </TouchableOpacity>
                </View>
                <Text style={styles.summaryValue}>$25.00 USD</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Protección de Pago</Text>
                <Text style={styles.summaryValueGreen}>INCLUIDA</Text>
              </View>
            </View>

            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total a Pagar</Text>
              <Text style={styles.totalValue}>$525.00 USD</Text>
            </View>

            <View style={styles.guaranteeBanner}>
              <Ionicons name="shield-checkmark" size={24} color={colors.primary} />
              <Text style={styles.guaranteeText}>
                Tu pago se mantiene seguro en depósito hasta que apruebes el trabajo.{' '}
                <Text style={styles.guaranteeBold}>Garantía WORKNEX™</Text>.
              </Text>
            </View>
        </ScrollView>

        <View style={styles.footer}>
          <ActionButton title="Confirmar y Activar Proyecto" onPress={handleConfirm} />
          <TouchableOpacity style={styles.cancelBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.cancelText}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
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
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    width: '100%',
    maxHeight: '85%',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  dragHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.greyLight,
    alignSelf: 'center',
    marginTop: 12,
    marginBottom: 8,
  },
  header: {
    paddingHorizontal: rspacing.screen,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.greyBorder,
  },
  headerTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.xl,
    color: colors.textDark,
    textAlign: 'center',
  },
  scroll: { flex: 1 },
  scrollContent: { padding: rspacing.lg },
  sectionTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.md,
    color: colors.textDark,
    marginBottom: 12,
  },
  deliverablesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: rspacing.lg,
  },
  deliverableTag: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.greyBorder,
  },
  deliverableText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: 13,
    color: colors.textDark,
  },
  summarySection: {
    marginBottom: 20,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  summaryLabel: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.md,
    color: colors.textLight,
  },
  summaryLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  summaryValue: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.textDark,
  },
  summaryValueGreen: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.green,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: colors.greyBorder,
    marginBottom: 12,
  },
  totalLabel: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.lg,
    color: colors.textDark,
  },
  totalValue: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 20,
    color: colors.primary,
  },
  guaranteeBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    backgroundColor: colors.greyBorder,
    borderRadius: scale(12),
    padding: 16,
    marginTop: 8,
  },
  guaranteeText: {
    flex: 1,
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textLight,
    lineHeight: 18,
  },
  guaranteeBold: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.sm,
    color: colors.primary,
  },
  footer: {
    padding: rspacing.lg,
    paddingTop: 16,
    paddingBottom: Platform.OS === 'ios' ? 34 : 24,
    borderTopWidth: 1,
    borderTopColor: colors.greyBorder,
  },
  cancelBtn: {
    alignItems: 'center',
    paddingVertical: 16,
    marginTop: 8,
  },
  cancelText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.textDark,
  },
});
