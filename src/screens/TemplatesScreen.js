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

const TAB_KEYS = ['all', 'contracts', 'forms', 'legal', 'hr'];

const ICON_COLORS = {
  blue: colors.primaryLightBg,
  purple: '#EDE9FE',
  orange: '#FFEDD5',
};

const BADGE_STYLES = {
  primary: { bg: colors.primary, text: colors.white },
  purple: { bg: colors.purple, text: colors.white },
};

function createTemplatesStyles(layout) {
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
    headerIcon: { padding: 4 },
    searchBar: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.sm,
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
    subtitle: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textLight,
      marginHorizontal: pad,
      marginTop: 2,
      marginBottom: rs.sm,
    },
    tabsScroll: { marginBottom: 0, flexGrow: 0 },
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
      paddingHorizontal: pad,
      paddingBottom: scale(100),
      alignItems: 'center',
    },
    scrollInner: {
      width: '100%',
      maxWidth: columnMax,
    },
    templateCard: {
      width: '100%',
      backgroundColor: colors.white,
      borderRadius: scale(16),
      padding: rs.lg,
      marginBottom: rs.md,
      borderWidth: 1,
      borderColor: 'rgba(10, 28, 71, 0.06)',
      ...shadows.card,
    },
    cardTop: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: rs.sm,
    },
    cardIcon: {
      width: scale(44),
      height: scale(44),
      borderRadius: scale(12),
      alignItems: 'center',
      justifyContent: 'center',
    },
    cardBadge: {
      paddingHorizontal: rs.sm,
      paddingVertical: scale(4),
      borderRadius: scale(8),
    },
    badgeText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.xs,
    },
    templateTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.textDark,
      marginBottom: 4,
    },
    templateSubtitle: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textLight,
      marginBottom: rs.md,
    },
    templatePrice: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textDark,
      marginBottom: rs.md,
    },
    priceFree: { color: colors.primary },
    includesTitle: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.sm,
      color: colors.textDark,
      marginBottom: rs.sm,
    },
    featureRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.sm,
      marginBottom: rs.xs,
    },
    featureText: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textLight,
      flex: 1,
    },
    actionsRow: { flexDirection: 'row', gap: rs.md, marginTop: rs.md, flexWrap: 'wrap' },
    previewBtn: {
      flex: 1,
      minWidth: scale(120),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: rs.xs,
      paddingVertical: scale(12),
      borderRadius: scale(12),
      borderWidth: 1,
      borderColor: colors.greyBorder,
    },
    previewBtnText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textDark,
    },
    actionBtn: {
      flex: 1,
      minWidth: scale(120),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: rs.xs,
      paddingVertical: scale(12),
      borderRadius: scale(12),
      backgroundColor: colors.primary,
    },
    actionBtnText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.white,
    },
    footerDisclaimer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.sm,
      padding: rs.md,
      backgroundColor: colors.greyBorder,
      borderRadius: scale(12),
      marginBottom: rs.xl,
    },
    disclaimerText: {
      flex: 1,
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textMuted,
    },
  });
}

export default function TemplatesScreen({ navigation }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createTemplatesStyles);
  const [activeTab, setActiveTab] = useState('all');

  const TEMPLATES = useMemo(
    () => [
      {
        id: '1',
        title: t('templates.card1.title'),
        subtitle: t('templates.card1.subtitle'),
        price: t('common.free'),
        priceType: 'free',
        badge: t('templates.card1.badge'),
        badgeColor: 'primary',
        iconColor: 'blue',
        features: [t('templates.card1.f1'), t('templates.card1.f2'), t('templates.card1.f3')],
        actionKey: 'download',
      },
      {
        id: '2',
        title: t('templates.card2.title'),
        subtitle: t('templates.card2.subtitle'),
        price: t('templates.card2.price'),
        priceType: 'paid',
        badge: t('templates.card2.badge'),
        badgeColor: 'purple',
        iconColor: 'purple',
        features: [t('templates.card2.f1'), t('templates.card2.f2')],
        actionKey: 'buy',
      },
      {
        id: '3',
        title: t('templates.card3.title'),
        subtitle: t('templates.card3.subtitle'),
        price: t('common.free'),
        priceType: 'free',
        badge: null,
        iconColor: 'orange',
        features: [t('templates.card3.f1'), t('templates.card3.f2')],
        actionKey: 'download',
      },
    ],
    [t],
  );

  const handlePreview = () => {
    navigation.navigate('DisclaimerModal');
  };

  const handleAction = (template) => {
    navigation.navigate('DisclaimerModal');
  };

  const handleAcquire = (template) => {
    navigation.navigate('ConfirmPurchase', { title: template.title, price: 5000 });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {t('templates.pageTitle')}
        </Text>
        <View style={styles.headerRight}>
          <LanguageHeaderButton style={styles.langInHeader} />
          <TouchableOpacity style={styles.headerIcon}>
            <Ionicons name="options-outline" size={scale(24)} color={colors.textDark} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.searchBar}>
        <Ionicons name="search" size={scale(20)} color={colors.textMuted} />
        <TextInput
          style={styles.searchInput}
          placeholder={t('templates.searchPlaceholder')}
          placeholderTextColor={colors.textMuted}
        />
      </View>

      <Text style={styles.subtitle}>{t('templates.intro')}</Text>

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
              {t(`templates.tabs.${tabKey}`)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.scrollInner}>
        {TEMPLATES.map((template) => (
          <View key={template.id} style={styles.templateCard}>
            <View style={styles.cardTop}>
              <View style={[styles.cardIcon, { backgroundColor: ICON_COLORS[template.iconColor] }]}>
                <Ionicons
                  name={template.iconColor === 'purple' ? 'shield-checkmark' : template.iconColor === 'orange' ? 'folder-open' : 'document-text'}
                  size={scale(24)}
                  color={template.iconColor === 'blue' ? colors.primary : template.iconColor === 'purple' ? colors.purple : colors.orange}
                />
              </View>
              {template.badge && (
                <View style={[styles.cardBadge, { backgroundColor: BADGE_STYLES[template.badgeColor]?.bg || colors.primaryLightBg }]}>
                  <Text style={[styles.badgeText, { color: BADGE_STYLES[template.badgeColor]?.text || colors.primary }]}>
                    {template.badge}
                  </Text>
                </View>
              )}
            </View>
            <Text style={styles.templateTitle}>{template.title}</Text>
            <Text style={styles.templateSubtitle}>{template.subtitle}</Text>
            <Text style={[styles.templatePrice, template.priceType === 'free' && styles.priceFree]}>
              {template.price}
            </Text>
            <Text style={styles.includesTitle}>{t('templates.includes')}</Text>
            {template.features.map((f, i) => (
              <View key={i} style={styles.featureRow}>
                <Ionicons name="checkmark-circle" size={scale(18)} color={colors.primary} />
                <Text style={styles.featureText}>{f}</Text>
              </View>
            ))}
            <View style={styles.actionsRow}>
              <TouchableOpacity style={styles.previewBtn} onPress={handlePreview}>
                <Ionicons name="eye-outline" size={scale(18)} color={colors.textDark} />
                <Text style={styles.previewBtnText}>{t('templates.preview')}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.actionBtn}
                onPress={() => (template.actionKey === 'buy' ? handleAcquire(template) : handleAction(template))}
              >
                <Ionicons
                  name={template.actionKey === 'buy' ? 'bag-outline' : 'download-outline'}
                  size={scale(18)}
                  color={colors.white}
                />
                <Text style={styles.actionBtnText}>
                  {template.actionKey === 'buy' ? t('common.buy') : t('common.download')}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        <View style={styles.footerDisclaimer}>
          <Ionicons name="information-circle-outline" size={scale(20)} color={colors.textMuted} />
          <Text style={styles.disclaimerText}>{t('templates.disclaimer')}</Text>
        </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
