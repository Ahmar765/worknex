import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ActionButton from '../components/ActionButton';
import { colors, scale } from '../constants/theme';
import useResponsiveStyles from '../hooks/useResponsiveStyles';

function createStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  const columnMax = Math.min(layout.width - pad * 2, 520);
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.backgroundSoft },
    header: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
      paddingHorizontal: pad,
      paddingVertical: rs.md,
    },
    content: {
      flex: 1,
      alignItems: 'center',
      paddingHorizontal: pad,
      paddingTop: rs.xl,
      maxWidth: columnMax,
      alignSelf: 'center',
      width: '100%',
    },
    iconWrapper: {
      width: scale(120),
      height: scale(120),
      borderRadius: scale(60),
      backgroundColor: colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: rs.lg,
    },
    title: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.title,
      color: colors.textDark,
      marginBottom: rs.md,
      textAlign: 'center',
    },
    message: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.lg,
      color: colors.textLight,
      lineHeight: scale(24),
      textAlign: 'center',
      marginBottom: rs.xl,
    },
    button: {
      width: '100%',
      marginBottom: rs.lg,
    },
    linkText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.primary,
    },
  });
}

export default function RequestSuccessScreen({ navigation }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createStyles);

  const handleDashboard = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'DashboardTabs', params: { mode: 'client' } }],
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleDashboard}>
          <Ionicons name="close" size={scale(24)} color={colors.textDark} />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.iconWrapper}>
          <Ionicons name="checkmark" size={scale(64)} color={colors.white} />
        </View>
        <Text style={styles.title}>{t('requestSuccess.title')}</Text>
        <Text style={styles.message}>{t('requestSuccess.message')}</Text>

        <ActionButton
          title={t('requestSuccess.dashboard')}
          onPress={handleDashboard}
          style={styles.button}
        />

        <TouchableOpacity onPress={handleDashboard}>
          <Text style={styles.linkText}>{t('requestSuccess.home')}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
