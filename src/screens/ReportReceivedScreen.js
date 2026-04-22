import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, scale } from '../constants/theme';
import { useTranslation } from 'react-i18next';
import useResponsiveStyles from '../hooks/useResponsiveStyles';

function createReportReceivedStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  const columnMax = Math.min(layout.width - pad * 2, 600);
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-end',
      paddingHorizontal: pad,
      paddingVertical: rs.md,
    },
    headerSpacer: { flex: 1 },
    scroll: { flex: 1 },
    scrollContent: {
      flexGrow: 1,
      alignItems: 'center',
      paddingBottom: scale(120),
    },
    scrollColumn: { width: '100%', maxWidth: columnMax, alignSelf: 'center', alignItems: 'center' },
    iconWrap: {
      position: 'relative',
      marginTop: rs.xl,
      marginBottom: rs.lg,
    },
    exclamationBadge: {
      position: 'absolute',
      bottom: scale(-4),
      right: scale(-8),
      width: scale(28),
      height: scale(28),
      borderRadius: scale(14),
      backgroundColor: colors.orange,
      alignItems: 'center',
      justifyContent: 'center',
    },
    exclamationText: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.white,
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
      color: colors.textDark,
      textAlign: 'center',
      marginBottom: rs.md,
      lineHeight: scale(24),
    },
    subMessage: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textLight,
      textAlign: 'center',
      marginBottom: rs.xl,
      lineHeight: scale(22),
    },
    recommendationBox: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: rs.md,
      padding: rs.lg,
      backgroundColor: '#FEF3C7',
      borderRadius: scale(12),
      marginBottom: rs.xl,
      width: '100%',
    },
    recommendationContent: { flex: 1 },
    recommendationTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.md,
      color: colors.textDark,
      marginBottom: rs.sm,
    },
    recommendationText: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textDark,
      lineHeight: scale(20),
    },
    helpLink: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.sm,
    },
    helpLinkText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.primary,
    },
    footer: {
      padding: pad,
      paddingBottom: scale(32),
      backgroundColor: colors.white,
      borderTopWidth: 1,
      borderTopColor: colors.greyBorder,
    },
    primaryBtn: {
      backgroundColor: colors.orange,
      borderRadius: scale(12),
      paddingVertical: rs.md,
      alignItems: 'center',
      marginBottom: rs.md,
    },
    primaryBtnText: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.white,
    },
    secondaryBtn: {
      alignItems: 'center',
      paddingVertical: rs.sm,
    },
    secondaryBtnText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.primary,
    },
  });
}

export default function ReportReceivedScreen({ navigation, route }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createReportReceivedStyles);
  const projectName = route?.params?.projectName || t('serviceOrder.reportProjectSample');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerSpacer} />
        <TouchableOpacity onPress={() => navigation.navigate('ServiceOrder')}>
          <Ionicons name="close" size={scale(24)} color={colors.textDark} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.scrollColumn}>
          <View style={styles.iconWrap}>
            <Ionicons name="document-text" size={scale(64)} color={colors.orange} />
            <View style={styles.exclamationBadge}>
              <Text style={styles.exclamationText}>!</Text>
            </View>
          </View>

          <Text style={styles.title}>{t('reportReceived.title')}</Text>
          <Text style={styles.message}>{t('reportReceived.message', { name: projectName })}</Text>
          <Text style={styles.subMessage}>{t('reportReceived.subMessage')}</Text>

          <View style={styles.recommendationBox}>
            <Ionicons name="bulb" size={scale(24)} color={colors.orange} />
            <View style={styles.recommendationContent}>
              <Text style={styles.recommendationTitle}>{t('reportReceived.recommendationTitle')}</Text>
              <Text style={styles.recommendationText}>{t('reportReceived.recommendationText')}</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.helpLink}>
            <Ionicons name="help-circle-outline" size={scale(22)} color={colors.primary} />
            <Text style={styles.helpLinkText}>{t('reportReceived.disputesHelp')}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => navigation.navigate('ServiceOrder')}
        >
          <Text style={styles.primaryBtnText}>{t('reportReceived.backOrder')}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryBtn}>
          <Text style={styles.secondaryBtnText}>{t('reportReceived.helpCenter')}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
