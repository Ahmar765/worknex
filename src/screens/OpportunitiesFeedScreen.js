import React, { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, scale, shadows } from '../constants/theme';
import useResponsiveStyles from '../hooks/useResponsiveStyles';

function createOpportunitiesFeedStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  const sidePad = scale(10);
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.backgroundSoft },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: pad,
      paddingVertical: rs.md,
      borderBottomWidth: 1,
      borderBottomColor: 'rgba(0, 123, 255, 0.08)',
      backgroundColor: colors.surface,
      ...shadows.header,
    },
    headerTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.logoNavy,
    },
    headerIcons: { flexDirection: 'row', gap: scale(12), alignItems: 'center' },
    headerIcon: { position: 'relative', padding: scale(4) },
    notifBadge: {
      position: 'absolute',
      top: 0,
      right: 0,
      width: scale(8),
      height: scale(8),
      borderRadius: scale(4),
      backgroundColor: colors.red,
    },
    scroll: { flex: 1 },
    scrollContent: {
      flexGrow: 1,
      alignItems: 'stretch',
      paddingTop: rs.sm,
      paddingBottom: scale(100),
    },
    scrollColumn: { width: '100%', paddingHorizontal: sidePad },
    heroCard: {
      borderRadius: scale(20),
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: 'rgba(10, 28, 71, 0.06)',
      ...shadows.card,
      marginBottom: rs.lg,
    },
    heroInner: {
      paddingHorizontal: rs.lg,
      paddingTop: rs.lg,
      paddingBottom: rs.md,
    },
    heroTopRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: rs.md,
      marginBottom: rs.md,
    },
    heroTextCol: { flex: 1 },
    greeting: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: scale(28),
      color: colors.textDark,
      marginBottom: scale(4),
    },
    subGreeting: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.textDark,
      opacity: 0.9,
      marginBottom: 0,
    },
    searchBar: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.sm + scale(4),
      backgroundColor: colors.white,
      borderRadius: scale(16),
      paddingHorizontal: rs.md,
      paddingVertical: scale(14),
      marginBottom: rs.md,
      borderWidth: 1,
      borderColor: 'rgba(10, 28, 71, 0.06)',
      ...shadows.input,
    },
    searchInput: {
      flex: 1,
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.lg,
      color: colors.textDark,
    },
    filtersScroll: { marginBottom: 0, flexGrow: 0 },
    filtersContent: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.sm + scale(4),
      paddingLeft: scale(2),
      paddingRight: scale(16),
    },
    filterIconBtn: {
      width: scale(40),
      height: scale(40),
      borderRadius: scale(20),
      backgroundColor: colors.white,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: 'rgba(10, 28, 71, 0.06)',
      ...shadows.input,
    },
    filterChip: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: rs.md,
      paddingVertical: scale(10),
      borderRadius: scale(20),
      backgroundColor: colors.white,
      borderWidth: 1,
      borderColor: 'rgba(10, 28, 71, 0.06)',
      ...shadows.input,
    },
    filterChipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
    filterChipIcon: { marginRight: scale(6) },
    filterText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textDark,
    },
    filterTextActive: { color: colors.white },
    opportunityCard: {
      backgroundColor: colors.white,
      borderRadius: scale(16),
      padding: rs.md,
      marginBottom: rs.md,
      borderWidth: 1,
      borderColor: 'rgba(10, 28, 71, 0.06)',
      ...shadows.card,
    },
    cardTopRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      marginBottom: rs.sm + scale(4),
    },
    companyRow: { flexDirection: 'row', alignItems: 'center', flex: 1 },
    avatar: {
      width: scale(36),
      height: scale(36),
      borderRadius: scale(18),
      backgroundColor: colors.greyLight,
      marginRight: rs.sm + scale(4),
      borderWidth: 2,
      borderColor: colors.white,
      ...shadows.input,
    },
    avatarWithInitials: {
      backgroundColor: '#D4A574',
      alignItems: 'center',
      justifyContent: 'center',
    },
    avatarInitials: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.md,
      color: colors.white,
    },
    companyInfo: { flex: 1 },
    oppCompany: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.md,
      color: colors.textDark,
      marginBottom: scale(2),
    },
    oppMeta: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textLight,
    },
    statusTag: {
      paddingHorizontal: scale(10),
      paddingVertical: scale(4),
      borderRadius: scale(12),
    },
    statusVerified: { backgroundColor: colors.primaryLightBg },
    statusNew: { backgroundColor: colors.greyLight },
    statusTagText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.sm,
    },
    statusVerifiedText: { color: colors.green },
    statusNewText: { color: colors.textLight },
    oppTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.textDark,
      marginBottom: rs.sm,
    },
    tagsRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: rs.sm,
      marginBottom: rs.sm,
    },
    tag: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: scale(10),
      paddingVertical: scale(5),
      borderRadius: scale(10),
    },
    tagPrimary: { backgroundColor: colors.primaryLightBg },
    tagPurple: { backgroundColor: '#EDE9FE' },
    tagGrey: { backgroundColor: colors.greyLight },
    tagIcon: { marginRight: scale(4) },
    tagText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.sm,
    },
    tagTextPrimary: { color: colors.primary },
    tagTextPurple: { color: '#7C3AED' },
    tagTextGrey: { color: colors.textLight },
    budgetSection: { marginBottom: rs.md },
    budgetLabel: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textLight,
      marginBottom: scale(4),
    },
    budgetValue: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.textDark,
    },
    budgetUnit: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textLight,
    },
    oppActions: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.sm + scale(4),
    },
    detailsBtn: {
      flex: 0.9,
      minHeight: scale(48),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: scale(12),
      paddingHorizontal: rs.md,
      borderRadius: scale(12),
      borderWidth: 1,
      borderColor: 'rgba(0, 123, 255, 0.22)',
      backgroundColor: colors.white,
    },
    detailsBtnText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.primary,
    },
    proposalBtn: {
      flex: 1.1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: rs.sm,
      minHeight: scale(48),
      paddingVertical: scale(12),
      borderRadius: scale(12),
      backgroundColor: colors.primary,
      ...shadows.button,
    },
    proposalBtnText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.sm,
      color: colors.white,
      flexShrink: 1,
      textAlign: 'center',
    },
  });
}

export default function OpportunitiesFeedScreen({ navigation }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createOpportunitiesFeedStyles);

  const FILTERS = useMemo(
    () => [
      { key: 'all', label: t('opportunities.filters.all'), icon: null },
      { key: 'location', label: t('opportunities.filters.location'), icon: 'location-outline' },
      { key: 'cert', label: t('opportunities.filters.cert'), icon: 'checkmark-circle-outline' },
      { key: 'budget', label: t('opportunities.filters.budget'), icon: 'cash-outline' },
    ],
    [t],
  );

  const OPPORTUNITIES = useMemo(
    () => [
      {
        company: t('opportunities.opp1.company'),
        initials: null,
        location: t('opportunities.opp1.location'),
        time: t('opportunities.opp1.time'),
        status: t('opportunities.opp1.status'),
        statusType: 'verified',
        title: t('opportunities.opp1.title'),
        tags: [
          { label: t('opportunities.opp1.tag1'), color: 'primary', icon: 'checkmark-circle' },
          { label: t('opportunities.opp1.tag2'), color: 'grey' },
        ],
        budgetLabel: t('common.budgetClient'),
        budget: t('opportunities.opp1.budget'),
        budgetUnit: t('common.perProject'),
      },
      {
        company: t('opportunities.opp2.company'),
        initials: 'SV',
        location: t('opportunities.opp2.location'),
        time: t('opportunities.opp2.time'),
        status: null,
        title: t('opportunities.opp2.title'),
        tags: [
          { label: t('opportunities.opp2.tag1'), color: 'purple' },
          { label: t('opportunities.opp2.tag2'), color: 'grey' },
        ],
        budgetLabel: t('common.budgetClient'),
        budget: t('opportunities.opp2.budget'),
        budgetUnit: t('common.perVisit'),
      },
      {
        company: t('opportunities.opp3.company'),
        initials: null,
        location: t('opportunities.opp3.location'),
        time: t('opportunities.opp3.time'),
        status: t('opportunities.opp3.status'),
        statusType: 'new',
        title: t('opportunities.opp3.title'),
        tags: [
          { label: t('opportunities.opp3.tag1'), color: 'grey', icon: 'construct-outline' },
          { label: t('opportunities.opp3.tag2'), color: 'grey', icon: 'location-outline' },
        ],
        budgetLabel: t('common.budgetClient'),
        budget: t('opportunities.opp3.budget'),
        budgetUnit: t('common.fixedPrice'),
      },
    ],
    [t],
  );

  const [activeFilter, setActiveFilter] = useState('all');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{t('opportunities.title')}</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.headerIcon}>
            <Ionicons name="search" size={scale(24)} color={colors.textDark} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerIcon}>
            <Ionicons name="notifications" size={scale(24)} color={colors.textDark} />
            <View style={styles.notifBadge} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.scrollColumn}>
          <View style={styles.heroCard}>
            <LinearGradient
              colors={['#FFFFFF', '#F2F7FF']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.heroInner}
            >
              <View style={styles.heroTopRow}>
                <View style={styles.heroTextCol}>
                  <Text style={styles.greeting}>{t('opportunities.greeting')}</Text>
                  <Text style={styles.subGreeting}>{t('opportunities.subGreeting')}</Text>
                </View>
              </View>

              <View style={styles.searchBar}>
                <Ionicons name="search" size={scale(20)} color={colors.textMuted} />
                <TextInput
                  style={styles.searchInput}
                  placeholder={t('opportunities.searchPlaceholderDetail')}
                  placeholderTextColor={colors.textMuted}
                />
              </View>

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.filtersScroll}
                contentContainerStyle={styles.filtersContent}
              >
                <TouchableOpacity style={styles.filterIconBtn}>
                  <Ionicons name="options-outline" size={scale(22)} color={colors.textDark} />
                </TouchableOpacity>
                {FILTERS.map((f) => (
                  <TouchableOpacity
                    key={f.key}
                    style={[styles.filterChip, activeFilter === f.key && styles.filterChipActive]}
                    onPress={() => setActiveFilter(f.key)}
                  >
                    {f.icon && (
                      <Ionicons
                        name={f.icon}
                        size={scale(14)}
                        color={activeFilter === f.key ? colors.white : colors.textDark}
                        style={styles.filterChipIcon}
                      />
                    )}
                    <Text style={[styles.filterText, activeFilter === f.key && styles.filterTextActive]}>
                      {f.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </LinearGradient>
          </View>

          {OPPORTUNITIES.map((opp, i) => (
            <View key={i} style={styles.opportunityCard}>
              <View style={styles.cardTopRow}>
                <View style={styles.companyRow}>
                  <View style={[styles.avatar, opp.initials && styles.avatarWithInitials]}>
                    {opp.initials ? (
                      <Text style={styles.avatarInitials}>{opp.initials}</Text>
                    ) : null}
                  </View>
                <View style={styles.companyInfo}>
                    <Text style={styles.oppCompany} numberOfLines={1}>
                      {opp.company}
                    </Text>
                    <Text style={styles.oppMeta} numberOfLines={1}>
                      {opp.location} • {opp.time}
                    </Text>
                  </View>
                </View>
                {opp.status && (
                  <View
                    style={[
                      styles.statusTag,
                      opp.statusType === 'verified' ? styles.statusVerified : styles.statusNew,
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusTagText,
                        opp.statusType === 'verified' ? styles.statusVerifiedText : styles.statusNewText,
                      ]}
                    >
                      {opp.status}
                    </Text>
                  </View>
                )}
              </View>

              <Text style={styles.oppTitle} numberOfLines={2}>
                {opp.title}
              </Text>

              <View style={styles.tagsRow}>
                {opp.tags.map((tag, j) => (
                  <View
                    key={j}
                    style={[
                      styles.tag,
                      tag.color === 'primary' && styles.tagPrimary,
                      tag.color === 'purple' && styles.tagPurple,
                      tag.color === 'grey' && styles.tagGrey,
                    ]}
                  >
                    {tag.icon && (
                      <Ionicons
                        name={tag.icon}
                        size={scale(12)}
                        color={
                          tag.color === 'primary'
                            ? colors.primary
                            : tag.color === 'purple'
                            ? '#7C3AED'
                            : colors.textLight
                        }
                        style={styles.tagIcon}
                      />
                    )}
                    <Text
                      style={[
                        styles.tagText,
                        tag.color === 'primary' && styles.tagTextPrimary,
                        tag.color === 'purple' && styles.tagTextPurple,
                        tag.color === 'grey' && styles.tagTextGrey,
                      ]}
                      numberOfLines={1}
                    >
                      {tag.label}
                    </Text>
                  </View>
                ))}
              </View>

              <View style={styles.budgetSection}>
                <Text style={styles.budgetLabel}>{opp.budgetLabel}</Text>
                <Text style={styles.budgetValue}>
                  {opp.budget}
                  <Text style={styles.budgetUnit}> {opp.budgetUnit}</Text>
                </Text>
              </View>

              <View style={styles.oppActions}>
                <TouchableOpacity
                  style={styles.detailsBtn}
                  onPress={() => navigation.navigate('SolutionDetail', { opportunity: opp })}
                >
                  <Text style={styles.detailsBtnText} numberOfLines={1}>
                    {t('opportunities.viewDetails')}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.proposalBtn}
                  onPress={() => navigation.navigate('SolutionDetail', { opportunity: opp })}
                >
                  <Text style={styles.proposalBtnText} numberOfLines={2}>
                    {t('opportunities.sendProposal')}
                  </Text>
                  <Ionicons name="send" size={scale(16)} color={colors.white} />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
