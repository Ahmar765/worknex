import React, { useState, useMemo, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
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
import { colors, scale } from '../constants/theme';
import useResponsiveStyles from '../hooks/useResponsiveStyles';

const TAB_KEYS = ['all', 'pending', 'seen', 'accepted', 'rejected'];

function createMyProposalsStyles(layout) {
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
      paddingVertical: rs.lg,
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
    scrollContent: { flexGrow: 1, alignItems: 'center', paddingBottom: scale(100) },
    scrollColumn: { width: '100%', maxWidth: columnMax, alignSelf: 'center' },
    subtitle: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textLight,
      marginTop: rs.lg,
      marginBottom: rs.lg,
    },
    tabsScroll: { marginBottom: rs.lg, flexGrow: 0, alignSelf: 'stretch' },
    tabsContent: {
      gap: rs.sm,
      paddingRight: rs.xl,
      paddingHorizontal: 0,
      alignItems: 'center',
    },
    tab: {
      paddingHorizontal: rs.md,
      paddingVertical: scale(10),
      borderRadius: scale(20),
      backgroundColor: colors.greyLight,
    },
    tabActive: { backgroundColor: colors.primary },
    tabText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textDark,
    },
    tabTextActive: { color: colors.white },
    filterRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: rs.lg,
    },
    filterText: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: scale(13),
      color: colors.textLight,
    },
    sortBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: scale(4),
    },
    sortText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textDark,
    },
    proposalCard: {
      backgroundColor: colors.white,
      borderRadius: scale(16),
      padding: rs.lg,
      marginBottom: rs.md,
      borderWidth: 1,
      borderColor: colors.greyBorder,
    },
    proposalHeader: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: rs.sm,
    },
    proposalTitleBlock: { flex: 1 },
    proposalTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.textDark,
      marginBottom: scale(4),
    },
    proposalCompany: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: scale(13),
      color: colors.textLight,
    },
    proposalOffer: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.primary,
    },
    proposalMessage: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: scale(13),
      color: colors.textLight,
      lineHeight: scale(20),
      marginTop: rs.sm,
      marginBottom: rs.md,
    },
    actionsRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: rs.sm,
    },
    actionBtn: {
      paddingVertical: scale(10),
      paddingHorizontal: rs.md,
      borderRadius: scale(8),
      borderWidth: 1,
      borderColor: colors.greyBorder,
    },
    actionBtnPrimary: {
      borderColor: colors.primary,
      backgroundColor: colors.primaryLightBg,
    },
    actionBtnText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: scale(13),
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
      padding: rs.lg,
    },
    modalContent: {
      backgroundColor: colors.white,
      borderRadius: scale(20),
      padding: scale(32),
      width: '100%',
      maxWidth: columnMax,
      alignItems: 'center',
    },
    modalIcon: {
      marginBottom: rs.lg,
    },
    modalTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: scale(20),
      color: colors.textDark,
      marginBottom: rs.sm,
      textAlign: 'center',
    },
    modalMessage: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textLight,
      lineHeight: scale(22),
      textAlign: 'center',
      marginBottom: rs.lg,
    },
    modalSecondaryBtn: {
      width: '100%',
      paddingVertical: scale(14),
      marginBottom: rs.sm,
      alignItems: 'center',
    },
    modalSecondaryText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.lg,
      color: colors.textDark,
    },
    modalPrimaryBtn: {
      width: '100%',
      paddingVertical: scale(14),
      backgroundColor: colors.primary,
      borderRadius: scale(12),
      alignItems: 'center',
    },
    modalPrimaryText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.lg,
      color: colors.white,
    },
  });
}

export default function MyProposalsScreen({ navigation }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createMyProposalsStyles);
  const PROPOSALS = useMemo(
    () => [
      {
        id: '1',
        title: 'Desarrollo Web React',
        company: 'TechSolutions',
        offer: '$450',
        status: 'accepted',
        statusText: t('myProposals.statusAccepted'),
        message: null,
        actions: [{ key: 'viewAgreement', primary: true }],
      },
      {
        id: '2',
        title: 'Diseño de Logo Corporativo',
        company: 'BrandCo',
        offer: '$350',
        status: 'rejected',
        statusText: t('myProposals.statusRejected'),
        message: t('myProposals.msgRejected'),
        actions: [],
      },
      {
        id: '3',
        title: 'Consultoría de Marketing',
        company: 'GrowthLab',
        offer: '$1,200',
        status: 'pending',
        statusText: t('myProposals.statusPending'),
        message: t('myProposals.msgPending'),
        actions: [
          { key: 'edit' },
          { key: 'withdraw' },
          { key: 'sendRevision' },
        ],
      },
      {
        id: '4',
        title: 'Migración de Base de Datos',
        company: 'DataCorp',
        offer: '$850',
        status: 'pending',
        statusText: t('myProposals.statusPending'),
        message: null,
        actions: [{ key: 'edit' }, { key: 'withdraw' }],
      },
    ],
    [t],
  );

  const actionLabel = useCallback(
    (key) => {
      switch (key) {
        case 'viewAgreement':
          return t('myProposals.actionViewAgreement');
        case 'edit':
          return t('myProposals.actionEdit');
        case 'withdraw':
          return t('myProposals.actionWithdraw');
        case 'sendRevision':
          return t('myProposals.actionSendRevision');
        default:
          return key;
      }
    },
    [t],
  );

  const [activeTab, setActiveTab] = useState('all');
  const [withdrawModal, setWithdrawModal] = useState(null);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'accepted':
        return <Ionicons name="checkmark-circle" size={scale(24)} color={colors.green} />;
      case 'rejected':
        return <Ionicons name="close-circle" size={scale(24)} color={colors.red} />;
      default:
        return <Ionicons name="time" size={scale(24)} color="#F59E0B" />;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={scale(24)} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('myProposals.title')}</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.scrollColumn}>
          <Text style={styles.subtitle}>{t('myProposals.subtitle')}</Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.tabsScroll}
            contentContainerStyle={styles.tabsContent}
          >
            {TAB_KEYS.map((tabKey) => (
              <TouchableOpacity
                key={tabKey}
                style={[styles.tab, activeTab === tabKey && styles.tabActive]}
                onPress={() => setActiveTab(tabKey)}
              >
                <Text style={[styles.tabText, activeTab === tabKey && styles.tabTextActive]}>
                  {t(`myProposals.tabs.${tabKey}`)}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={styles.filterRow}>
            <Text style={styles.filterText}>{t('myProposals.showing')}</Text>
            <TouchableOpacity style={styles.sortBtn}>
              <Text style={styles.sortText}>{t('myProposals.sortRecent')}</Text>
              <Ionicons name="chevron-down" size={scale(16)} color={colors.textDark} />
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
                {p.actions.map((action) => (
                  <TouchableOpacity
                    key={action.key}
                    style={[
                      styles.actionBtn,
                      action.primary && styles.actionBtnPrimary,
                    ]}
                    onPress={() => {
                      if (action.key === 'withdraw') setWithdrawModal(p);
                      else if (action.key === 'edit') navigation.navigate('EditProposal', { proposalId: p.id });
                      else if (action.key === 'sendRevision') navigation.navigate('SendRevision', { proposalId: p.id });
                    }}
                  >
                    <Text
                      style={[
                        styles.actionBtnText,
                        action.primary && styles.actionBtnTextPrimary,
                      ]}
                    >
                      {actionLabel(action.key)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ))}
        </View>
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
              <Ionicons name="warning" size={scale(40)} color={colors.red} />
            </View>
            <Text style={styles.modalTitle}>{t('myProposals.withdrawTitle')}</Text>
            <Text style={styles.modalMessage}>{t('myProposals.withdrawMessage')}</Text>
            <TouchableOpacity
              style={styles.modalSecondaryBtn}
              onPress={() => setWithdrawModal(null)}
            >
              <Text style={styles.modalSecondaryText}>{t('myProposals.keepProposal')}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.modalPrimaryBtn}
              onPress={() => setWithdrawModal(null)}
            >
              <Text style={styles.modalPrimaryText}>{t('myProposals.confirmWithdraw')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
