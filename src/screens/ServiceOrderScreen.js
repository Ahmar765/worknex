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

const MILESTONES = [
  { id: '1', title: 'Hito 1: Diseño de Interfaz', status: 'Pendiente', statusType: 'pending' },
  { id: '2', title: 'Hito 2: Prototipo', status: 'No iniciado', statusType: 'notStarted' },
  { id: '3', title: 'Hito 3: Entrega Final', status: 'No iniciado', statusType: 'notStarted' },
];

const DOCUMENTS = [
  { name: 'Propuesta Aceptada', icon: 'document-text', size: '+1.2 MB' },
  { name: 'Archivos del Proyecto', icon: 'folder', size: 'ZIP +24 MB' },
];

export default function ServiceOrderScreen({ navigation, route }) {
  const orderId = route?.params?.orderId || 'WX-9821';

  const getStatusColor = (type) => {
    switch (type) {
      case 'pending': return colors.orange;
      case 'notStarted': return colors.textMuted;
      default: return colors.textMuted;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Orden de Servicio</Text>
        <View style={styles.statusBadge}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>En progreso</Text>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.verifiedBanner}>
          <Ionicons name="shield-checkmark" size={20} color={colors.white} />
          <Text style={styles.verifiedText}>Registro Digital Verificado</Text>
          <Text style={styles.orderId}>Orden #{orderId}</Text>
        </View>

        <View style={styles.detailsGrid}>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Inicio</Text>
            <Text style={styles.detailValue}>12 Oct 2023</Text>
          </View>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Entrega Est.</Text>
            <Text style={styles.detailValue}>25 Oct 2023</Text>
          </View>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Categoría</Text>
            <Text style={styles.detailValue}>Diseño Web</Text>
          </View>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>ID Proyecto</Text>
            <Text style={styles.detailValue}>#{orderId}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Partes Involucradas</Text>
          <View style={styles.partiesRow}>
            <View style={styles.party}>
              <View style={styles.partyAvatar} />
              <Text style={styles.partyName}>Cliente TechSolutions</Text>
            </View>
            <Ionicons name="arrow-forward" size={20} color={colors.textMuted} />
            <View style={styles.party}>
              <View style={styles.partyAvatar} />
              <Text style={styles.partyName}>Provee Juán Pérez</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Alcance del Proyecto</Text>
          <Text style={styles.scopeText}>
            Rediseño completo de la interfaz de usuario para el sitio web de
            comercio electrónico. Se espera un diseño moderno, funcional y
            orientado a la conversión móvil.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Estructura de Ejecución</Text>
          {MILESTONES.map((m) => (
            <View key={m.id} style={styles.milestoneRow}>
              <View style={[styles.milestoneDot, { backgroundColor: getStatusColor(m.statusType) }]} />
              <View style={styles.milestoneContent}>
                <Text style={styles.milestoneTitle}>{m.title}</Text>
                <Text style={styles.milestoneStatus}>{m.status}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Documentos Asociados</Text>
          {DOCUMENTS.map((doc, i) => (
            <View key={i} style={styles.docRow}>
              <Ionicons name={doc.icon} size={24} color={colors.primary} />
              <View style={styles.docInfo}>
                <Text style={styles.docName}>{doc.name}</Text>
                <Text style={styles.docSize}>{doc.size}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.financialSection}>
          <Text style={styles.financialLabel}>Monto Total</Text>
          <Text style={styles.financialValue}>$1,150.00</Text>
        </View>

        <Text style={styles.legalNote}>
          Aceptas las reglas operativas, comunicación y resolución de disputas.
          Generado digitalmente el 12 Oct 2023 14:30 PM Ref: Rx71_3031
        </Text>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.primaryBtn}>
          <Ionicons name="play" size={20} color={colors.white} />
          <Text style={styles.primaryBtnText}>Confirmar inicio de servicio</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.secondaryBtn}
          onPress={() => navigation.navigate('ReportProblem', { orderId, projectName: 'Rediseño de Identidad Corporativa' })}
        >
          <Text style={styles.secondaryBtnText}>Reportar un problema</Text>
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
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.green,
  },
  statusText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: 13,
    color: colors.textDark,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: rspacing.screen, paddingBottom: scale(120) },
  verifiedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: scale(12),
    padding: 16,
    marginTop: 20,
    marginBottom: 20,
    gap: 12,
  },
  verifiedText: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.md,
    color: colors.white,
    flex: 1,
  },
  orderId: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: 13,
    color: 'rgba(255,255,255,0.9)',
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginBottom: rspacing.lg,
  },
  detailItem: {
    width: '47%',
  },
  detailLabel: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textLight,
    marginBottom: 4,
  },
  detailValue: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.textDark,
  },
  section: { marginBottom: rspacing.lg },
  sectionTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.lg,
    color: colors.textDark,
    marginBottom: 12,
  },
  partiesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  party: {
    flex: 1,
    alignItems: 'center',
  },
  partyAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.greyLight,
    marginBottom: 8,
  },
  partyName: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.sm,
    color: colors.textDark,
    textAlign: 'center',
  },
  scopeText: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.md,
    color: colors.textLight,
    lineHeight: 22,
  },
  milestoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  milestoneDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  milestoneContent: { flex: 1 },
  milestoneTitle: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.textDark,
    marginBottom: 2,
  },
  milestoneStatus: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textLight,
  },
  docRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
    paddingVertical: 8,
  },
  docInfo: { flex: 1 },
  docName: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.textDark,
  },
  docSize: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textMuted,
  },
  financialSection: {
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: colors.greyBorder,
    marginTop: 8,
    marginBottom: 16,
  },
  financialLabel: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.md,
    color: colors.textLight,
    marginBottom: 4,
  },
  financialValue: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 24,
    color: colors.primary,
  },
  legalNote: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 11,
    color: colors.textMuted,
    lineHeight: 16,
  },
  footer: {
    padding: rspacing.lg,
    paddingBottom: 32,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.greyBorder,
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 16,
    backgroundColor: colors.primary,
    borderRadius: scale(12),
    marginBottom: 12,
  },
  primaryBtnText: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.lg,
    color: colors.white,
  },
  secondaryBtn: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  secondaryBtnText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.textDark,
  },
});