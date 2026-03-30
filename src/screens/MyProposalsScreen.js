import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, rspacing, rfonts, scale } from '../constants/theme';

const TABS = ['Todo', 'Pendiente', 'Visto', 'Aceptada', 'Rechazada'];

const PROPOSALS = [
  {
    id: '1',
    title: 'Desarrollo Web React',
    company: 'TechSolutions',
    offer: '$450',
    status: 'accepted',
    statusText: 'Aceptada',
    message: null,
    actions: ['Ver Detalles del Acuerdo'],
  },
  {
    id: '2',
    title: 'Diseño de Logo Corporativo',
    company: 'BrandCo',
    offer: '$350',
    status: 'rejected',
    statusText: 'Rechazada',
    message: 'El cliente seleccionó otra propuesta para el proceso.',
    actions: [],
  },
  {
    id: '3',
    title: 'Consultoría de Marketing',
    company: 'GrowthLab',
    offer: '$1,200',
    status: 'pending',
    statusText: 'Pendiente',
    message: 'El cliente no ha revisado tu propuesta. Puedes enviar una revisión para mejorar tus servicios.',
    actions: ['Editar', 'Retirar', 'Enviar revisión'],
  },
  {
    id: '4',
    title: 'Migración de Base de Datos',
    company: 'DataCorp',
    offer: '$850',
    status: 'pending',
    statusText: 'Pendiente',
    message: null,
    actions: ['Editar', 'Retirar'],
  },
];

export default function MyProposalsScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('Todo');
  const [withdrawModal, setWithdrawModal] = useState(null);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'accepted':
        return <Ionicons name="checkmark-circle" size={24} color={colors.green} />;
      case 'rejected':
        return <Ionicons name="close-circle" size={24} color={colors.red} />;
      default:
        return <Ionicons name="time" size={24} color="#F59E0B" />;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Mis Propuestas</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.subtitle}>
          Sigue el estado de las propuestas que has enviado a los clientes.
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.tabsScroll}
          contentContainerStyle={styles.tabsContent}
        >
          {TABS.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, activeTab === tab && styles.tabActive]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.filterRow}>
          <Text style={styles.filterText}>Mostrando 4 propuestas</Text>
          <TouchableOpacity style={styles.sortBtn}>
            <Text style={styles.sortText}>Más recientes</Text>
            <Ionicons name="chevron-down" size={16} color={colors.textDark} />
          </TouchableOpacity>
        </View>

        {PROPOSALS.map((p) => (
          <View key={p.id} style={styles.proposalCard}>
            <View style={styles.proposalHeader}>
              {getStatusIcon(p.status)}
              <View style={styles.proposalTitleBlock}>
                <Text style={styles.proposalTitle}>{p.title}</Text>
                <Text style={styles.proposalCompany}>{p.company}</Text>
              </View>
              <Text style={styles.proposalOffer}>{p.offer}</Text>
            </View>
            {p.message && (
              <Text style={styles.proposalMessage}>{p.message}</Text>
            )}
            <View style={styles.actionsRow}>
              {p.actions.map((action, i) => (
                <TouchableOpacity
                  key={i}
                  style={[
                    styles.actionBtn,
                    action === 'Ver Detalles del Acuerdo' && styles.actionBtnPrimary,
                  ]}
                  onPress={() => {
                    if (action === 'Retirar') setWithdrawModal(p);
                    else if (action === 'Editar') navigation.navigate('EditProposal', { proposalId: p.id });
                    else if (action === 'Enviar revisión') navigation.navigate('SendRevision', { proposalId: p.id });
                  }}
                >
                  <Text
                    style={[
                      styles.actionBtnText,
                      action === 'Ver Detalles del Acuerdo' && styles.actionBtnTextPrimary,
                    ]}
                  >
                    {action}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>

      <Modal
        visible={!!withdrawModal}
        transparent
        animationType="fade"
        onRequestClose={() => setWithdrawModal(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalIcon}>
              <Ionicons name="warning" size={40} color={colors.red} />
            </View>
            <Text style={styles.modalTitle}>¿Retirar propuesta?</Text>
            <Text style={styles.modalMessage}>
              Esta acción es irreversible y afecta únicamente a esta propuesta.
              Ten en cuenta que, si el proyecto continúa activo, podrás enviar una
              nueva propuesta en el futuro.
            </Text>
            <TouchableOpacity
              style={styles.modalSecondaryBtn}
              onPress={() => setWithdrawModal(null)}
            >
              <Text style={styles.modalSecondaryText}>Mantener propuesta</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.modalPrimaryBtn}
              onPress={() => setWithdrawModal(null)}
            >
              <Text style={styles.modalPrimaryText}>Confirmar y retirar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
  },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: rspacing.screen, paddingBottom: scale(100) },
  subtitle: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.md,
    color: colors.textLight,
    marginTop: 20,
    marginBottom: 20,
  },
  tabsScroll: { marginBottom: 20 },
  tabsContent: { gap: 12, paddingRight: rspacing.screen },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: colors.greyLight,
  },
  tabActive: { backgroundColor: colors.primary },
  tabText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.textDark,
  },
  tabTextActive: { color: colors.white },
  filterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  filterText: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 13,
    color: colors.textLight,
  },
  sortBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  sortText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.textDark,
  },
  proposalCard: {
    backgroundColor: colors.white,
    borderRadius: scale(16),
    padding: rspacing.lg,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.greyBorder,
  },
  proposalHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  proposalTitleBlock: { flex: 1 },
  proposalTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.lg,
    color: colors.textDark,
    marginBottom: 4,
  },
  proposalCompany: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 13,
    color: colors.textLight,
  },
  proposalOffer: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.lg,
    color: colors.primary,
  },
  proposalMessage: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 13,
    color: colors.textLight,
    lineHeight: 20,
    marginTop: 12,
    marginBottom: 16,
  },
  actionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionBtn: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.greyBorder,
  },
  actionBtnPrimary: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLightBg,
  },
  actionBtnText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: 13,
    color: colors.textDark,
  },
  actionBtnTextPrimary: {
    color: colors.primary,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: rspacing.lg,
  },
  modalContent: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 32,
    width: '100%',
    maxWidth: 360,
    alignItems: 'center',
  },
  modalIcon: {
    marginBottom: 20,
  },
  modalTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 20,
    color: colors.textDark,
    marginBottom: 12,
    textAlign: 'center',
  },
  modalMessage: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.md,
    color: colors.textLight,
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: rspacing.lg,
  },
  modalSecondaryBtn: {
    width: '100%',
    paddingVertical: 14,
    marginBottom: 12,
    alignItems: 'center',
  },
  modalSecondaryText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.lg,
    color: colors.textDark,
  },
  modalPrimaryBtn: {
    width: '100%',
    paddingVertical: 14,
    backgroundColor: colors.primary,
    borderRadius: scale(12),
    alignItems: 'center',
  },
  modalPrimaryText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.lg,
    color: colors.white,
  },
});
