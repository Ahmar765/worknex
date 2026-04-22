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
import LanguageHeaderButton from '../components/LanguageHeaderButton';
import { colors, scale, shadows } from '../constants/theme';
import useResponsiveStyles from '../hooks/useResponsiveStyles';

function createMyAccountStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  const sidePad = scale(8);
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.backgroundSoft,
    },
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
    scroll: { flex: 1 },
    scrollContent: {
      flexGrow: 1,
      alignItems: 'stretch',
      paddingTop: rs.md,
      paddingBottom: scale(24),
    },
    scrollColumn: { width: '100%', paddingHorizontal: sidePad },
    profileSection: {
      alignItems: 'center',
      paddingVertical: rs.xl,
      paddingHorizontal: rs.lg,
      marginBottom: rs.md,
      backgroundColor: colors.white,
      borderRadius: scale(16),
      borderWidth: 1,
      borderColor: 'rgba(10, 28, 71, 0.06)',
      ...shadows.card,
    },
    avatarWrapper: {
      position: 'relative',
      marginBottom: rs.md,
    },
    avatar: {
      width: scale(100),
      height: scale(100),
      borderRadius: scale(50),
      backgroundColor: colors.greyLight,
      borderWidth: 3,
      borderColor: colors.white,
      ...shadows.card,
    },
    cameraButton: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      width: scale(36),
      height: scale(36),
      borderRadius: scale(18),
      backgroundColor: colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: scale(3),
      borderColor: colors.white,
      ...shadows.button,
    },
    userName: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.textDark,
      marginBottom: scale(6),
    },
    roleTag: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: scale(6),
      backgroundColor: colors.logoCardBg,
      paddingHorizontal: rs.md,
      paddingVertical: scale(8),
      borderRadius: scale(20),
      borderWidth: 1,
      borderColor: 'rgba(0, 123, 255, 0.12)',
    },
    roleTagText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.primary,
    },
    card: {
      backgroundColor: colors.white,
      borderRadius: scale(16),
      padding: rs.lg,
      marginBottom: rs.md,
      borderWidth: 1,
      borderColor: 'rgba(10, 28, 71, 0.06)',
      ...shadows.card,
    },
    sectionHeader: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.sm,
      color: colors.textMuted,
      marginBottom: rs.md,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    menuItem: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: scale(14),
      borderBottomWidth: 1,
      borderBottomColor: 'rgba(10, 28, 71, 0.06)',
    },
    menuItemLast: {
      borderBottomWidth: 0,
    },
    menuItemLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.md,
      flex: 1,
    },
    menuItemText: { flex: 1, minWidth: 0 },
    menuItemLabel: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.lg,
      color: colors.textDark,
    },
    menuItemSubtitle: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textLight,
      marginTop: scale(2),
    },
    menuBadge: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textMuted,
      backgroundColor: colors.surfaceMuted,
      paddingHorizontal: scale(10),
      paddingVertical: scale(4),
      borderRadius: scale(12),
      borderWidth: 1,
      borderColor: 'rgba(10, 28, 71, 0.06)',
    },
    verifiedRight: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.sm,
    },
    greenDot: {
      width: scale(8),
      height: scale(8),
      borderRadius: scale(4),
      backgroundColor: colors.green,
    },
    logoutText: {
      color: colors.red,
    },
    version: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textMuted,
      textAlign: 'center',
      marginTop: rs.md,
      marginBottom: scale(8),
    },
  });
}

export default function MyAccountScreen({ navigation }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createMyAccountStyles);

  const BASIC_INFO = useMemo(
    () => [
      { id: 'edit', icon: 'create-outline', label: t('account.editProfile'), navigate: 'EditProfile' },
      { id: 'verify', icon: 'shield-checkmark', label: t('account.verificationStatus'), verified: true },
    ],
    [t],
  );

  const CONFIG = useMemo(
    () => [
      { id: 'notif', icon: 'notifications-outline', label: t('account.notifications') },
      { id: 'sec', icon: 'lock-closed-outline', label: t('account.security') },
    ],
    [t],
  );

  const TRANSACTIONS = useMemo(
    () => [
      {
        id: 'pay',
        icon: 'card-outline',
        label: t('account.transactions'),
        subtitle: t('account.paymentsSubtitle'),
        badge: t('common.soonBadge'),
        noChevron: true,
      },
      { id: 'help', icon: 'help-circle-outline', label: t('account.help') },
      { id: 'logout', icon: 'log-out-outline', label: t('account.logout'), isLogout: true, noChevron: true },
    ],
    [t],
  );

  const handleLogout = () => {
    navigation.getParent()?.getParent()?.reset({
      index: 0,
      routes: [{ name: 'RoleSelection' }],
    });
  };

  const renderMenuItem = (item, isLast) => {
    if (item.isLogout) {
      return (
        <TouchableOpacity key={item.id} style={[styles.menuItem, isLast && styles.menuItemLast]} onPress={handleLogout}>
          <View style={styles.menuItemLeft}>
            <Ionicons name={item.icon} size={scale(22)} color={colors.red} />
            <Text style={[styles.menuItemLabel, styles.logoutText]}>{item.label}</Text>
          </View>
        </TouchableOpacity>
      );
    }
    return (
      <TouchableOpacity
        key={item.id || item.label}
        style={[styles.menuItem, isLast && styles.menuItemLast]}
        onPress={() => item.navigate && navigation.getParent()?.navigate(item.navigate)}
      >
        <View style={styles.menuItemLeft}>
          <Ionicons
            name={item.icon}
            size={scale(22)}
            color={item.badge ? colors.textMuted : colors.primary}
          />
          <View style={styles.menuItemText}>
            <Text style={styles.menuItemLabel}>{item.label}</Text>
            {item.subtitle && (
              <Text style={styles.menuItemSubtitle}>{item.subtitle}</Text>
            )}
          </View>
        </View>
        {item.verified ? (
          <View style={styles.verifiedRight}>
            <View style={styles.greenDot} />
            <Ionicons name="chevron-forward" size={scale(20)} color={colors.textMuted} />
          </View>
        ) : item.badge ? (
          <Text style={styles.menuBadge}>{item.badge}</Text>
        ) : !item.noChevron ? (
          <Ionicons name="chevron-forward" size={scale(20)} color={colors.textMuted} />
        ) : null}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {t('account.title')}
        </Text>
        <View style={styles.headerRight}>
          <LanguageHeaderButton style={styles.langInHeader} />
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.scrollColumn}>
          <View style={styles.profileSection}>
            <View style={styles.avatarWrapper}>
              <View style={styles.avatar} />
              <TouchableOpacity style={styles.cameraButton}>
                <Ionicons name="camera" size={scale(16)} color={colors.white} />
              </TouchableOpacity>
            </View>
            <Text style={styles.userName}>{t('account.userName')}</Text>
            <View style={styles.roleTag}>
              <Ionicons name="checkmark-circle" size={scale(14)} color={colors.primary} />
              <Text style={styles.roleTagText}>{t('account.roleTag')}</Text>
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionHeader}>{t('account.basicInfo')}</Text>
            {BASIC_INFO.map((item, i) => renderMenuItem(item, i === BASIC_INFO.length - 1))}
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionHeader}>{t('account.settings')}</Text>
            {CONFIG.map((item, i) => renderMenuItem(item, i === CONFIG.length - 1))}
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionHeader}>{t('account.transactions')}</Text>
            {TRANSACTIONS.map((item, i) => renderMenuItem(item, i === TRANSACTIONS.length - 1))}
          </View>

          <Text style={styles.version}>{t('common.version')}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
