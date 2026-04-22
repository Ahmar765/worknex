import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, scale } from '../constants/theme';
import useResponsiveStyles from '../hooks/useResponsiveStyles';

function createStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  const columnMax = Math.min(layout.width - pad * 2, 520);
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.backgroundSoft,
    },
    header: {
      paddingHorizontal: pad,
      paddingVertical: rs.md,
      alignItems: 'center',
    },
    logo: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.primary,
    },
    content: {
      flex: 1,
    },
    contentContainer: {
      flexGrow: 1,
      paddingHorizontal: pad,
      paddingTop: rs.xl,
      paddingBottom: rs.xl,
      alignItems: 'center',
    },
    inner: {
      width: '100%',
      maxWidth: columnMax,
      alignItems: 'center',
    },
    iconWrapper: {
      marginBottom: rs.lg,
    },
    hourglassIcon: {
      position: 'relative',
      width: scale(120),
      height: scale(120),
      borderRadius: scale(60),
      backgroundColor: colors.primaryLightBg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    notifBadge: {
      position: 'absolute',
      top: -scale(4),
      right: -scale(4),
      width: scale(28),
      height: scale(28),
      borderRadius: scale(14),
      backgroundColor: colors.white,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 2,
      borderColor: colors.primaryLightBg,
    },
    title: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.hero,
      color: colors.textDark,
      marginBottom: rs.md,
      textAlign: 'center',
    },
    message: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.lg,
      color: colors.textLight,
      lineHeight: scale(24),
      marginBottom: rs.sm,
      textAlign: 'center',
    },
    whileWait: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textMuted,
      lineHeight: scale(22),
      marginBottom: rs.lg,
      textAlign: 'center',
    },
    timeBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.sm,
      paddingHorizontal: rs.md,
      paddingVertical: rs.sm,
      backgroundColor: colors.primaryLightBg,
      borderRadius: scale(20),
      marginBottom: rs.xl,
    },
    timeText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.primary,
    },
    homeButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: rs.sm,
      width: '100%',
      paddingVertical: rs.md,
      backgroundColor: colors.primary,
      borderRadius: scale(12),
      marginBottom: rs.lg,
    },
    homeButtonText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.lg,
      color: colors.white,
    },
    exploreLink: {
      marginBottom: rs.xl,
    },
    exploreText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.lg,
      color: colors.primary,
    },
    supportLink: {},
    supportText: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textMuted,
    },
  });
}

export default function ValidationInProgressScreen({ navigation, route }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createStyles);
  const mode = route?.params?.mode || 'client';

  const goToDashboard = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Dashboard', params: { mode } }],
    });
  };

  const handleGoHome = goToDashboard;
  const handleExplore = goToDashboard;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.logo}>{t('common.brand')}</Text>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.inner}>
          <View style={styles.iconWrapper}>
            <View style={styles.hourglassIcon}>
              <Ionicons name="hourglass" size={scale(80)} color={colors.primary} />
              <View style={styles.notifBadge}>
                <Ionicons name="alert" size={scale(16)} color="#F59E0B" />
              </View>
            </View>
          </View>

          <Text style={styles.title}>{t('validation.title')}</Text>
          <Text style={styles.message}>{t('validation.message')}</Text>
          <Text style={styles.whileWait}>{t('validation.whileWait')}</Text>

          <View style={styles.timeBadge}>
            <Ionicons name="time" size={scale(16)} color={colors.primary} />
            <Text style={styles.timeText}>{t('validation.timeBadge')}</Text>
          </View>

          <TouchableOpacity style={styles.homeButton} onPress={handleGoHome}>
            <Ionicons name="home" size={scale(20)} color={colors.white} />
            <Text style={styles.homeButtonText}>{t('validation.goHome')}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.exploreLink} onPress={handleExplore}>
            <Text style={styles.exploreText}>{t('validation.explore')}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.supportLink}>
            <Text style={styles.supportText}>{t('validation.support')}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
