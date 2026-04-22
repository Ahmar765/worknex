import React from 'react';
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
import { colors, scale } from '../constants/theme';
import useResponsiveStyles from '../hooks/useResponsiveStyles';

function createProposalSentStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  const columnMax = Math.min(layout.width - pad * 2, 600);
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    scroll: { flex: 1 },
    scrollContent: {
      flexGrow: 1,
      paddingTop: scale(60),
      paddingBottom: scale(60),
      alignItems: 'center',
    },
    scrollColumn: { width: '100%', maxWidth: columnMax, alignSelf: 'center', paddingHorizontal: pad },
    iconWrapper: {
      marginBottom: rs.xl,
    },
    iconOuter: {
      width: scale(120),
      height: scale(120),
      borderRadius: scale(60),
      backgroundColor: colors.greyBorder,
      alignItems: 'center',
      justifyContent: 'center',
    },
    iconInner: {
      width: scale(80),
      height: scale(80),
      borderRadius: scale(40),
      backgroundColor: colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    title: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xxl,
      color: colors.textDark,
      textAlign: 'center',
      marginBottom: rs.sm,
    },
    subtitle: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textLight,
      textAlign: 'center',
      marginBottom: rs.xl,
      paddingHorizontal: rs.lg,
    },
    infoBox: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: rs.sm,
      marginBottom: rs.xl,
      padding: rs.lg,
      backgroundColor: colors.primaryLightBg,
      borderRadius: scale(12),
    },
    infoText: {
      flex: 1,
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textDark,
      lineHeight: scale(20),
    },
    primaryBtn: {
      width: '100%',
      paddingVertical: rs.md,
      backgroundColor: colors.primary,
      borderRadius: scale(12),
      alignItems: 'center',
      marginBottom: rs.md,
      minHeight: scale(52),
    },
    primaryBtnText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.lg,
      color: colors.white,
    },
    secondaryBtn: {
      paddingVertical: rs.sm,
    },
    secondaryBtnText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.primary,
    },
  });
}

export default function ProposalSentScreen({ navigation }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createProposalSentStyles);
  const handleMyProposals = () => {
    navigation.navigate('MyProposals');
  };

  const handleOpportunities = () => {
    navigation.navigate('OpportunitiesFeed');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.scrollColumn}>
          <View style={styles.iconWrapper}>
            <View style={styles.iconOuter}>
              <View style={styles.iconInner}>
                <Ionicons name="paper-plane" size={scale(48)} color={colors.white} />
              </View>
            </View>
          </View>
          <Text style={styles.title}>{t('proposalSent.title')}</Text>
          <Text style={styles.subtitle}>{t('proposalSent.subtitle')}</Text>

          <View style={styles.infoBox}>
            <Ionicons name="information-circle" size={scale(24)} color={colors.primary} />
            <Text style={styles.infoText}>{t('proposalSent.info')}</Text>
          </View>

          <TouchableOpacity style={styles.primaryBtn} onPress={handleMyProposals}>
            <Text style={styles.primaryBtnText}>{t('proposalSent.myProposals')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryBtn} onPress={handleOpportunities}>
            <Text style={styles.secondaryBtnText}>{t('proposalSent.opportunities')}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
