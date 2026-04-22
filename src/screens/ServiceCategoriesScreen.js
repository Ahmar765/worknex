import React, { useMemo } from 'react';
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
import ActionButton from '../components/ActionButton';
import { colors, scale } from '../constants/theme';
import useResponsiveStyles from '../hooks/useResponsiveStyles';

function createServiceCategoriesStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  const columnMax = Math.min(layout.width - pad * 2, 600);
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: pad,
      paddingVertical: rs.md,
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
    scrollColumn: { width: '100%', maxWidth: columnMax, alignSelf: 'center', paddingHorizontal: pad },
    searchBar: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.sm + scale(4),
      backgroundColor: colors.white,
      borderRadius: scale(12),
      paddingHorizontal: rs.md,
      paddingVertical: rs.sm + scale(4),
      marginTop: scale(20),
      marginBottom: rs.lg,
      borderWidth: 1,
      borderColor: colors.greyBorder,
    },
    searchInput: {
      flex: 1,
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.lg,
      color: colors.textDark,
    },
    sectionTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.textDark,
      marginBottom: rs.sm,
    },
    sectionDesc: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textLight,
      lineHeight: scale(22),
      marginBottom: rs.lg,
    },
    verifyCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.primaryLightBg,
      borderRadius: scale(16),
      padding: rs.lg,
      marginBottom: rs.lg,
      flexWrap: 'wrap',
      gap: rs.sm + scale(4),
    },
    verifyCardText: { flex: 1, minWidth: scale(180) },
    verifyCardTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.textDark,
      marginBottom: scale(4),
    },
    verifyCardDesc: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textLight,
      lineHeight: scale(20),
    },
    verifyButton: {
      minWidth: scale(100),
    },
    categoriesGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: rs.sm + scale(4),
    },
    categoryCard: {
      width: '48%',
      backgroundColor: colors.white,
      borderRadius: scale(12),
      padding: rs.lg,
      borderWidth: 1,
      borderColor: colors.greyBorder,
    },
    categoryIcon: {
      marginBottom: rs.sm + scale(4),
    },
    categoryTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.textDark,
    },
    viewAll: {
      marginTop: rs.lg,
      alignItems: 'center',
    },
    viewAllText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.lg,
      color: colors.primary,
    },
  });
}

export default function ServiceCategoriesScreen({ navigation }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createServiceCategoriesStyles);
  const CATEGORIES = useMemo(
    () => [
      { id: 'it', icon: 'code-slash', title: t('serviceCategories.categories.it'), screen: 'ServiceCategoryDetail' },
      { id: 'legal', icon: 'document-text', title: t('serviceCategories.categories.legal'), screen: 'LegalServices' },
      { id: 'accounting', icon: 'calculator', title: t('serviceCategories.categories.accounting') },
      { id: 'insurance', icon: 'shield-checkmark', title: t('serviceCategories.categories.insurance') },
      { id: 'finance', icon: 'cash', title: t('serviceCategories.categories.finance') },
      { id: 'supplies', icon: 'cube', title: t('serviceCategories.categories.supplies') },
    ],
    [t],
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        {navigation.canGoBack() ? (
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={scale(24)} color={colors.textDark} />
          </TouchableOpacity>
        ) : (
          <View style={{ width: scale(24) }} />
        )}
        <Text style={styles.headerTitle}>{t('serviceCategories.title')}</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.scrollColumn}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={scale(20)} color={colors.textMuted} />
            <TextInput
              style={styles.searchInput}
              placeholder={t('serviceCategories.searchPlaceholder')}
              placeholderTextColor={colors.textMuted}
            />
          </View>

          <Text style={styles.sectionTitle}>{t('serviceCategories.sectionTitle')}</Text>
          <Text style={styles.sectionDesc}>{t('serviceCategories.sectionDesc')}</Text>

          <View style={styles.verifyCard}>
            <Ionicons name="checkmark-circle" size={scale(40)} color={colors.primary} />
            <View style={styles.verifyCardText}>
              <Text style={styles.verifyCardTitle}>{t('serviceCategories.verifyTitle')}</Text>
              <Text style={styles.verifyCardDesc}>{t('serviceCategories.verifyDesc')}</Text>
            </View>
            <ActionButton title={t('common.verify')} onPress={() => {}} style={styles.verifyButton} />
          </View>

          <View style={styles.categoriesGrid}>
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                style={styles.categoryCard}
                onPress={() => {
                  if (cat.screen) {
                    const stackNav = navigation.getParent?.() || navigation;
                    stackNav.navigate?.(cat.screen, {
                      categoryId: cat.id,
                      title: cat.title,
                    });
                  }
                }}
              >
                <View style={styles.categoryIcon}>
                  <Ionicons name={cat.icon} size={scale(28)} color={colors.primary} />
                </View>
                <Text style={styles.categoryTitle}>{cat.title}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={styles.viewAll}>
            <Text style={styles.viewAllText}>Ver todos</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
