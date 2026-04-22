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
import ActionButton from '../components/ActionButton';
import { colors, scale } from '../constants/theme';
import useResponsiveStyles from '../hooks/useResponsiveStyles';

function createSolutionDetailStyles(layout) {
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
      flex: 1,
    },
    headerRight: { flexDirection: 'row', gap: rs.md },
    scroll: { flex: 1 },
    scrollContent: { flexGrow: 1, alignItems: 'center', paddingBottom: scale(100) },
    scrollColumn: { width: '100%', maxWidth: columnMax, alignSelf: 'center' },
    budgetCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.white,
      borderRadius: scale(16),
      padding: rs.lg,
      marginTop: scale(20),
      marginBottom: rs.md,
      borderWidth: 1,
      borderColor: colors.greyBorder,
    },
    avatarPlaceholder: {
      width: scale(60),
      height: scale(60),
      borderRadius: scale(30),
      backgroundColor: colors.greyLight,
      marginRight: rs.md,
    },
    budgetInfo: {},
    budgetLabel: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textLight,
      marginBottom: scale(4),
    },
    budgetValue: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.textDark,
    },
    attributes: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: rs.md,
      marginBottom: scale(20),
    },
    attr: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: scale(6),
    },
    attrText: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: scale(13),
      color: colors.textLight,
    },
    clientSection: { marginBottom: rs.md },
    clientName: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.textDark,
      marginBottom: scale(4),
    },
    clientDesc: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textLight,
      marginBottom: rs.sm,
    },
    rating: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: scale(6),
    },
    ratingText: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: scale(13),
      color: colors.textLight,
    },
    tags: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: rs.sm,
      marginBottom: rs.lg,
    },
    tag: {
      paddingHorizontal: rs.sm,
      paddingVertical: rs.sm,
      borderRadius: scale(8),
      backgroundColor: colors.primaryLightBg,
    },
    tagText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: scale(13),
      color: colors.primary,
    },
    section: { marginBottom: rs.lg },
    sectionTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.textDark,
      marginBottom: rs.sm,
    },
    sectionText: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textLight,
      lineHeight: scale(22),
      marginBottom: rs.sm,
    },
    listItem: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: scale(10),
      marginBottom: rs.sm,
    },
    listText: {
      flex: 1,
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textLight,
      lineHeight: scale(20),
    },
    footer: {
      padding: rs.lg,
      paddingBottom: scale(32),
      backgroundColor: colors.white,
      borderTopWidth: 1,
      borderTopColor: colors.greyBorder,
    },
  });
}

export default function SolutionDetailScreen({ navigation, route }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createSolutionDetailStyles);
  const opportunity = route?.params?.opportunity || {};
  const projectName = opportunity.title || t('solutionDetail.defaultProject');

  const TAGS = useMemo(
    () => [t('solutionDetail.tag1'), t('solutionDetail.tag2'), t('solutionDetail.tag3'), t('solutionDetail.tag4')],
    [t],
  );
  const SCOPE_ITEMS = useMemo(
    () => [
      t('solutionDetail.conditionsLine1'),
      t('solutionDetail.conditionsLine2'),
      t('solutionDetail.conditionsLine3'),
      t('solutionDetail.conditionsLine4'),
    ],
    [t],
  );
  const DELIVERABLES = useMemo(
    () => [t('solutionDetail.del1'), t('solutionDetail.del2'), t('solutionDetail.del3')],
    [t],
  );

  const handleSendProposal = () => {
    navigation.navigate('SendProposal', { projectName, opportunity });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={scale(24)} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('solutionDetail.title')}</Text>
        <View style={styles.headerRight}>
          <TouchableOpacity>
            <Ionicons name="share-outline" size={scale(24)} color={colors.textDark} />
          </TouchableOpacity>
          <TouchableOpacity>
            <Ionicons name="ellipsis-vertical" size={scale(24)} color={colors.textDark} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.scrollColumn}>
          <View style={styles.budgetCard}>
            <View style={styles.avatarPlaceholder} />
            <View style={styles.budgetInfo}>
              <Text style={styles.budgetLabel}>{t('solutionDetail.refBudget')}</Text>
              <Text style={styles.budgetValue}>$1,500 - $3,000</Text>
            </View>
          </View>

          <View style={styles.attributes}>
            <View style={styles.attr}>
              <Ionicons name="time-outline" size={scale(16)} color={colors.textLight} />
              <Text style={styles.attrText}>{t('solutionDetail.postedAgo')}</Text>
            </View>
            <View style={styles.attr}>
              <Ionicons name="location-outline" size={scale(16)} color={colors.textLight} />
              <Text style={styles.attrText}>{t('solutionDetail.remote')}</Text>
            </View>
            <View style={styles.attr}>
              <Ionicons name="trending-up-outline" size={scale(16)} color={colors.textLight} />
              <Text style={styles.attrText}>{t('solutionDetail.expMid')}</Text>
            </View>
          </View>

          <View style={styles.clientSection}>
            <Text style={styles.clientName}>{t('solutionDetail.clientName')}</Text>
            <Text style={styles.clientDesc}>{t('solutionDetail.clientTagline')}</Text>
            <View style={styles.rating}>
              <Ionicons name="star" size={scale(14)} color="#F59E0B" />
              <Text style={styles.ratingText}>{t('solutionDetail.rating')}</Text>
            </View>
          </View>

          <View style={styles.tags}>
            {TAGS.map((tag, i) => (
              <View key={i} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('solutionDetail.generalTerms')}</Text>
            <Text style={styles.sectionText}>{t('solutionDetail.termType')}</Text>
            <Text style={styles.sectionText}>{t('solutionDetail.termPayment')}</Text>
            <Text style={styles.sectionText}>{t('solutionDetail.termStart')}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('solutionDetail.objective')}</Text>
            <Text style={styles.sectionText}>{t('solutionDetail.objectiveText')}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('solutionDetail.scopeTitle')}</Text>
            {SCOPE_ITEMS.map((item, i) => (
              <View key={i} style={styles.listItem}>
                <Ionicons name="checkmark-circle" size={scale(18)} color={colors.green} />
                <Text style={styles.listText}>{item}</Text>
              </View>
            ))}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('solutionDetail.deliverablesTitle')}</Text>
            {DELIVERABLES.map((item, i) => (
              <View key={i} style={styles.listItem}>
                <Ionicons name="checkmark-circle" size={scale(18)} color={colors.green} />
                <Text style={styles.listText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <ActionButton title={t('solutionDetail.sendProposal')} onPress={handleSendProposal} />
      </View>
    </SafeAreaView>
  );
}
