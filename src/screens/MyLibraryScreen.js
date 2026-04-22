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
import LanguageHeaderButton from '../components/LanguageHeaderButton';
import { colors, scale, shadows } from '../constants/theme';
import useResponsiveStyles from '../hooks/useResponsiveStyles';

const TAB_KEYS = ['all', 'contracts', 'invoices', 'legal', 'templates'];

function createMyLibraryStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  const columnMax = Math.min(layout.width - pad * 2, 600);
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
      gap: rs.sm,
      flexShrink: 0,
    },
    langInHeader: {
      marginRight: 0,
    },
    filterBtn: { padding: scale(4) },
    searchBar: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.md,
      marginHorizontal: pad,
      marginTop: rs.md,
      marginBottom: rs.md,
      paddingHorizontal: rs.md,
      paddingVertical: scale(12),
      backgroundColor: colors.white,
      borderRadius: scale(12),
      borderWidth: 1,
      borderColor: 'rgba(10, 28, 71, 0.06)',
      ...shadows.input,
      maxWidth: layout.isTablet ? layout.maxContentWidth : undefined,
      alignSelf: layout.isTablet ? 'center' : undefined,
      width: layout.isTablet ? '100%' : undefined,
    },
    searchInput: {
      flex: 1,
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.lg,
      color: colors.textDark,
    },
    tabsScroll: { marginTop: rs.xs, marginBottom: rs.xs, flexGrow: 0 },
    tabsContent: {
      paddingHorizontal: pad,
      paddingVertical: 0,
      paddingTop: 0,
      paddingBottom: rs.sm,
      gap: rs.xs,
      paddingRight: rs.xl,
      alignItems: 'center',
    },
    tab: {
      paddingHorizontal: scale(12),
      paddingVertical: scale(8),
      borderRadius: scale(12),
      backgroundColor: colors.white,
      borderWidth: 1,
      borderColor: colors.greyBorder,
    },
    tabActive: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    tabText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.xs,
      color: colors.textLight,
    },
    tabTextActive: { color: colors.white },
    scroll: { flex: 1 },
    scrollContent: {
      flexGrow: 1,
      alignItems: 'center',
      paddingHorizontal: pad,
      paddingBottom: scale(100),
    },
    scrollColumn: { width: '100%', maxWidth: columnMax, alignSelf: 'center' },
    listCard: {
      width: '100%',
      backgroundColor: colors.white,
      borderRadius: scale(16),
      borderWidth: 1,
      borderColor: 'rgba(10, 28, 71, 0.06)',
      overflow: 'hidden',
      ...shadows.card,
    },
    docRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: rs.md,
      paddingHorizontal: rs.md,
      borderBottomWidth: 1,
      borderBottomColor: 'rgba(10, 28, 71, 0.06)',
      gap: rs.md,
    },
    docIcon: {
      width: scale(48),
      height: scale(48),
      borderRadius: scale(12),
      backgroundColor: colors.primaryLightBg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    docInfo: { flex: 1 },
    docTitle: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textDark,
      marginBottom: scale(2),
    },
    docMeta: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textMuted,
    },
    shareBtn: { padding: scale(4) },
    storageCard: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: rs.lg,
      padding: rs.lg,
      backgroundColor: colors.white,
      borderRadius: scale(16),
      borderWidth: 1,
      borderColor: 'rgba(10, 28, 71, 0.06)',
      gap: rs.md,
      ...shadows.card,
    },
    storageInfo: { flex: 1 },
    storageTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.md,
      color: colors.textDark,
    },
    storageSub: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textLight,
    },
  });
}

export default function MyLibraryScreen({ navigation }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createMyLibraryStyles);
  const DOCUMENTS = useMemo(
    () => [
      { id: '1', title: t('library.doc1'), date: '12 Oct 2023', size: '2.4 MB', type: 'pdf' },
      { id: '2', title: t('library.doc2'), date: '10 Oct 2023', size: '1.1 MB', type: 'pdf' },
      { id: '3', title: t('library.doc3'), date: '08 Oct 2023', size: '0.5 MB', type: 'pdf' },
      { id: '4', title: t('library.doc4'), date: '05 Oct 2023', size: '3.2 MB', type: 'pdf' },
      { id: '5', title: t('library.doc5'), date: '01 Oct 2023', size: '0.8 MB', type: 'doc' },
    ],
    [t],
  );

  const [activeTab, setActiveTab] = useState('all');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {t('library.title')}
        </Text>
        <View style={styles.headerRight}>
          <LanguageHeaderButton style={styles.langInHeader} />
          <TouchableOpacity style={styles.filterBtn}>
            <Ionicons name="options-outline" size={scale(24)} color={colors.textDark} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.searchBar}>
        <Ionicons name="search" size={scale(20)} color={colors.textMuted} />
        <TextInput
          style={styles.searchInput}
          placeholder={t('library.searchPlaceholder')}
          placeholderTextColor={colors.textMuted}
        />
      </View>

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
              {t(`library.tabs.${tabKey}`)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.scrollColumn}>
          <View style={styles.listCard}>
            {DOCUMENTS.map((doc, idx) => (
              <View
                key={doc.id}
                style={[
                  styles.docRow,
                  idx === DOCUMENTS.length - 1 && { borderBottomWidth: 0 },
                ]}
              >
                <View style={styles.docIcon}>
                  <Ionicons
                    name={doc.type === 'pdf' ? 'document-text' : 'document'}
                    size={scale(28)}
                    color={colors.primary}
                  />
                </View>
                <View style={styles.docInfo}>
                  <Text style={styles.docTitle}>{doc.title}</Text>
                  <Text style={styles.docMeta}>
                    {doc.date} - {doc.size}
                  </Text>
                </View>
                <TouchableOpacity style={styles.shareBtn}>
                  <Ionicons name="share-outline" size={scale(22)} color={colors.textDark} />
                </TouchableOpacity>
              </View>
            ))}
          </View>

          <TouchableOpacity
            style={styles.storageCard}
            onPress={() => navigation.navigate('Storage')}
          >
            <Ionicons name="cloud" size={scale(24)} color={colors.primary} />
            <View style={styles.storageInfo}>
              <Text style={styles.storageTitle}>{t('library.storage')}</Text>
              <Text style={styles.storageSub}>{t('library.storageSub')}</Text>
            </View>
            <Ionicons name="chevron-forward" size={scale(20)} color={colors.textMuted} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
