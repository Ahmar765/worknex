import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { colors } from '../constants/theme';
import useResponsiveStyles from '../hooks/useResponsiveStyles';

function createStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  const columnMax = Math.min(layout.width - pad * 2, 560);
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.backgroundSoft,
    },
    content: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: pad,
      paddingVertical: rs.lg,
      maxWidth: columnMax,
      alignSelf: 'center',
      width: '100%',
    },
    title: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.textDark,
      textAlign: 'center',
    },
  });
}

export default function PlaceholderScreen({ route, title }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createStyles);
  const screenTitle = route?.params?.title || title;
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{screenTitle || t('placeholder.comingSoon')}</Text>
      </View>
    </SafeAreaView>
  );
}
