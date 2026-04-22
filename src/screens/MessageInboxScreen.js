import React, { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, scale, shadows } from '../constants/theme';
import LanguageHeaderButton from '../components/LanguageHeaderButton';
import useResponsiveLayout from '../hooks/useResponsiveLayout';
import { hp } from '../utils/responsive';

function createMessageInboxStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  const fabBottom = Math.max(hp(6), scale(56));
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.backgroundSoft },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: pad,
      paddingVertical: rs.md,
      backgroundColor: colors.surface,
      borderBottomWidth: 1,
      borderBottomColor: 'rgba(0, 123, 255, 0.08)',
      ...shadows.header,
    },
    headerTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.logoNavy,
      flex: 1,
      marginRight: rs.sm,
    },
    headerRight: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: scale(10),
      flexShrink: 0,
    },
    langInHeader: {
      marginRight: 0,
    },
    infoBtn: { padding: scale(4) },
    heroCard: {
      marginHorizontal: pad,
      marginTop: rs.md,
      marginBottom: rs.sm,
      borderRadius: scale(20),
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: 'rgba(10, 28, 71, 0.06)',
      ...shadows.card,
    },
    heroInner: {
      paddingHorizontal: rs.lg,
      paddingTop: rs.md,
      paddingBottom: rs.md,
    },
    searchBar: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.md,
      alignSelf: 'stretch',
      backgroundColor: colors.white,
      borderRadius: scale(16),
      paddingHorizontal: rs.md,
      paddingVertical: scale(12),
      borderWidth: 1,
      borderColor: 'rgba(10, 28, 71, 0.06)',
      ...shadows.input,
      maxWidth: layout.isTablet ? layout.maxContentWidth : undefined,
      width: layout.isTablet ? '100%' : undefined,
      alignSelf: layout.isTablet ? 'center' : undefined,
    },
    searchInput: {
      flex: 1,
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.lg,
      color: colors.textDark,
      minHeight: scale(40),
    },
    filterBtn: {
      padding: scale(4),
    },
    scroll: { flex: 1 },
    scrollContent: {
      paddingHorizontal: pad,
      paddingTop: rs.sm,
      paddingBottom: hp(14),
      maxWidth: layout.isTablet ? layout.maxContentWidth + pad * 2 : undefined,
      alignSelf: 'center',
      width: '100%',
    },
    threadCard: {
      backgroundColor: colors.white,
      borderRadius: scale(16),
      paddingVertical: rs.md,
      paddingHorizontal: rs.md,
      marginBottom: rs.sm + scale(6),
      borderWidth: 1,
      borderColor: 'rgba(10, 28, 71, 0.06)',
      overflow: 'hidden',
      ...shadows.card,
    },
    threadCardHighlight: {
      borderLeftWidth: 4,
      borderLeftColor: colors.primary,
      backgroundColor: '#F4F8FF',
    },
    actionBanner: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.sm,
      backgroundColor: '#FEF3C7',
      paddingVertical: scale(10),
      paddingHorizontal: rs.md,
      borderRadius: scale(12),
      marginBottom: rs.md,
    },
    actionBannerText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.orange,
      flex: 1,
    },
    threadTop: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    threadLeft: { flexDirection: 'row', flex: 1, alignItems: 'center' },
    avatar: {
      width: scale(44),
      height: scale(44),
      borderRadius: scale(22),
      backgroundColor: colors.greyLight,
      marginRight: rs.md,
      borderWidth: 2,
      borderColor: colors.white,
      ...shadows.input,
    },
    threadInfo: { flex: 1, minWidth: 0 },
    projectRow: {
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: rs.sm,
      marginBottom: scale(4),
    },
    projectTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.logoNavy,
    },
    statusTag: {
      paddingHorizontal: rs.sm,
      paddingVertical: scale(3),
      borderRadius: scale(8),
    },
    statusText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.xs,
    },
    senderName: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textLight,
      marginBottom: scale(2),
    },
    snippet: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textLight,
    },
    timeRow: {
      alignItems: 'flex-end',
      maxWidth: '28%',
    },
    newMessageRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: scale(6),
      marginBottom: scale(2),
    },
    newDot: {
      width: scale(6),
      height: scale(6),
      borderRadius: scale(3),
      backgroundColor: colors.primary,
    },
    newMessageText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.sm,
      color: colors.primary,
    },
    time: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textMuted,
    },
    filterModalContainer: {
      flex: 1,
      justifyContent: 'flex-end',
    },
    filterOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.4)',
    },
    filterSheet: {
      backgroundColor: colors.surface,
      borderTopLeftRadius: scale(24),
      borderTopRightRadius: scale(24),
      paddingBottom: scale(34),
      paddingHorizontal: pad,
      ...shadows.cardHover,
      maxHeight: hp(75),
    },
    dragHandle: {
      width: scale(40),
      height: scale(4),
      borderRadius: scale(2),
      backgroundColor: colors.greyLight,
      alignSelf: 'center',
      marginTop: scale(12),
      marginBottom: scale(8),
    },
    filterHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: rs.lg,
    },
    filterTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.textDark,
    },
    resetText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.primary,
    },
    filterContent: {
      marginBottom: rs.lg,
    },
    filterOption: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: scale(16),
      paddingHorizontal: scale(4),
    },
    filterOptionSelected: {
      backgroundColor: colors.greyBorder,
      marginHorizontal: -scale(4),
      paddingHorizontal: rs.sm,
      borderRadius: scale(12),
    },
    filterIconWrap: {
      width: scale(40),
      height: scale(40),
      borderRadius: scale(8),
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: rs.md,
    },
    filterLabel: {
      flex: 1,
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.lg,
      color: colors.textDark,
    },
    filterLabelSelected: {
      color: colors.textDark,
    },
    filterCount: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textMuted,
      marginRight: rs.md,
    },
    radioOuter: {
      width: scale(22),
      height: scale(22),
      borderRadius: scale(11),
      borderWidth: 2,
      borderColor: colors.greyLight,
      alignItems: 'center',
      justifyContent: 'center',
    },
    radioOuterSelected: {
      borderColor: colors.primary,
    },
    radioInner: {
      width: scale(12),
      height: scale(12),
      borderRadius: scale(6),
      backgroundColor: colors.primary,
    },
    applyBtn: {
      backgroundColor: colors.primary,
      borderRadius: scale(14),
      paddingVertical: rs.md,
      alignItems: 'center',
      ...shadows.button,
    },
    applyBtnText: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.white,
    },
    fab: {
      position: 'absolute',
      bottom: fabBottom,
      right: pad,
      width: scale(58),
      height: scale(58),
      borderRadius: scale(29),
      backgroundColor: colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 3,
      borderColor: 'rgba(255,255,255,0.95)',
      ...shadows.fab,
    },
  });
}

export default function MessageInboxScreen({ navigation }) {
  const layout = useResponsiveLayout();
  const styles = useMemo(() => createMessageInboxStyles(layout), [layout.width, layout.height]);
  const { t } = useTranslation();
  const FILTER_OPTIONS = useMemo(
    () => [
      { key: 'all', label: t('messages.filters.all'), icon: 'documents-outline', iconColor: colors.primaryDark, count: 12 },
      { key: 'pending', label: t('messages.filters.pending'), icon: 'chatbubble-arrow-forward-outline', iconColor: colors.orange, count: 3 },
      { key: 'active', label: t('messages.filters.active'), icon: 'rocket-outline', iconColor: colors.green, count: 5 },
      { key: 'closed', label: t('messages.filters.closed'), icon: 'checkmark-circle', iconColor: colors.primary, count: 4 },
    ],
    [t],
  );

  const THREADS = useMemo(
    () => [
      {
        id: '1',
        project: t('messages.thread1.project'),
        status: t('messages.thread1.status'),
        statusType: 'active',
        sender: 'Ana García',
        avatar: null,
        snippet: t('messages.thread1.snippet'),
        time: t('messages.thread1.time'),
        actionBanner: t('messages.thread1.banner'),
        hasNewMessage: true,
        openProjectSummary: true,
      },
      {
        id: '2',
        project: t('messages.thread2.project'),
        status: t('messages.thread2.status'),
        statusType: 'proposal',
        sender: 'Carlos M.',
        hasNewMessage: false,
        avatar: null,
        snippet: t('messages.thread2.snippet'),
        time: t('messages.thread2.time'),
        actionBanner: null,
      },
      {
        id: '3',
        project: t('messages.thread3.project'),
        status: t('messages.thread3.status'),
        hasNewMessage: false,
        statusType: 'closed',
        sender: 'Tech Solutions',
        avatar: null,
        snippet: t('messages.thread3.snippet'),
        time: t('messages.thread3.time'),
        actionBanner: null,
      },
      {
        id: '4',
        project: t('messages.thread4.project'),
        status: t('messages.thread4.status'),
        hasNewMessage: false,
        statusType: 'review',
        sender: 'Maria L.',
        avatar: null,
        snippet: t('messages.thread4.snippet'),
        time: t('messages.thread4.time'),
        actionBanner: t('messages.thread4.banner'),
      },
    ],
    [t],
  );

  const [search, setSearch] = useState('');
  const [filterVisible, setFilterVisible] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('all');

  const getStatusStyle = (type) => {
    switch (type) {
      case 'active': return { bg: colors.primary, text: colors.white };
      case 'proposal': return { bg: '#EDE9FE', text: colors.purple };
      case 'closed': return { bg: colors.greyLight, text: colors.textLight };
      case 'review': return { bg: '#FEF3C7', text: colors.orange };
      default: return { bg: colors.greyLight, text: colors.textLight };
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {t('messages.title')}
        </Text>
        <View style={styles.headerRight}>
          <LanguageHeaderButton style={styles.langInHeader} />
          <TouchableOpacity
            onPress={() => navigation.navigate('MessageSecurity')}
            style={styles.infoBtn}
          >
            <Ionicons name="shield-checkmark-outline" size={scale(22)} color={colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.filterBtn}
            onPress={() => setFilterVisible(true)}
          >
            <Ionicons name="options-outline" size={scale(24)} color={colors.textDark} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.heroCard}>
        <LinearGradient
          colors={['#FFFFFF', '#F2F7FF']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heroInner}
        >
          <View style={styles.searchBar}>
            <Ionicons name="search" size={scale(20)} color={colors.textMuted} />
            <TextInput
              style={styles.searchInput}
              value={search}
              onChangeText={setSearch}
              placeholder={t('messages.searchPlaceholder')}
              placeholderTextColor={colors.textMuted}
            />
          </View>
        </LinearGradient>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {THREADS.map((thread) => {
          const statusStyle = getStatusStyle(thread.statusType);
          return (
            <TouchableOpacity
              key={thread.id}
              style={[
                styles.threadCard,
                thread.hasNewMessage && styles.threadCardHighlight,
              ]}
              activeOpacity={0.7}
              onPress={() => {
                if (thread.openProjectSummary) {
                  navigation.navigate('ProjectSummary');
                }
              }}
            >
              {thread.actionBanner && (
                <View style={styles.actionBanner}>
                  <Ionicons name="alert-circle" size={scale(18)} color={colors.orange} />
                  <Text style={styles.actionBannerText}>{thread.actionBanner}</Text>
                </View>
              )}
              <View style={styles.threadTop}>
                <View style={styles.threadLeft}>
                  <View style={styles.avatar} />
                  <View style={styles.threadInfo}>
                    <View style={styles.projectRow}>
                      <Text style={styles.projectTitle}>{thread.project}</Text>
                      <View style={[styles.statusTag, { backgroundColor: statusStyle.bg }]}>
                        <Text style={[styles.statusText, { color: statusStyle.text }]}>
                          {thread.status}
                        </Text>
                      </View>
                    </View>
                    <Text style={styles.senderName}>{thread.sender}</Text>
                    <Text style={styles.snippet} numberOfLines={1}>{thread.snippet}</Text>
                  </View>
                </View>
                <View style={styles.timeRow}>
                  {thread.hasNewMessage && (
                    <View style={styles.newMessageRow}>
                      <View style={styles.newDot} />
                      <Text style={styles.newMessageText}>{t('common.newMessage')}</Text>
                    </View>
                  )}
                  <Text style={styles.time}>{thread.time}</Text>
                </View>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <Modal
        visible={filterVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setFilterVisible(false)}
      >
        <View style={styles.filterModalContainer}>
          <TouchableOpacity
            style={styles.filterOverlay}
            activeOpacity={1}
            onPress={() => setFilterVisible(false)}
          />
          <View style={styles.filterSheet}>
          <View style={styles.dragHandle} />
          <View style={styles.filterHeader}>
            <Text style={styles.filterTitle}>{t('messages.filterTitle')}</Text>
            <TouchableOpacity onPress={() => setSelectedFilter('all')}>
              <Text style={styles.resetText}>{t('common.reset')}</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.filterContent}>
            {FILTER_OPTIONS.map((opt) => (
              <TouchableOpacity
                key={opt.key}
                style={[
                  styles.filterOption,
                  selectedFilter === opt.key && styles.filterOptionSelected,
                ]}
                onPress={() => setSelectedFilter(opt.key)}
                activeOpacity={0.7}
              >
                <View style={[styles.filterIconWrap, { backgroundColor: opt.iconColor + '20' }]}>
                  <Ionicons name={opt.icon} size={scale(24)} color={opt.iconColor} />
                </View>
                <Text
                  style={[
                    styles.filterLabel,
                    selectedFilter === opt.key && styles.filterLabelSelected,
                  ]}
                >
                  {opt.label}
                </Text>
                <Text style={styles.filterCount}>({opt.count})</Text>
                <View style={[
                  styles.radioOuter,
                  selectedFilter === opt.key && styles.radioOuterSelected,
                ]}>
                  {selectedFilter === opt.key && <View style={styles.radioInner} />}
                </View>
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity
            style={styles.applyBtn}
            onPress={() => setFilterVisible(false)}
          >
            <Text style={styles.applyBtnText}>{t('common.applyFilters')}</Text>
          </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <TouchableOpacity
        style={styles.fab}
        onPress={() => {}}
      >
        <Ionicons name="pencil" size={scale(24)} color={colors.white} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

