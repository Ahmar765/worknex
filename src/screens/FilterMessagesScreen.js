import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ActionButton from '../components/ActionButton';
import { colors, scale } from '../constants/theme';
import useResponsiveStyles from '../hooks/useResponsiveStyles';

const FILTER_KEYS = [
  { key: 'all', icon: 'documents-outline', count: 12 },
  { key: 'pending', icon: 'clipboard-outline', count: 3 },
  { key: 'active', icon: 'rocket-outline', count: 5 },
  { key: 'closed', icon: 'checkmark-done-outline', count: 4 },
];

function createFilterMessagesStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  const columnMax = Math.min(layout.width - pad * 2, 600);
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: pad,
      paddingVertical: rs.md,
      borderBottomWidth: 1,
      borderBottomColor: colors.greyBorder,
    },
    headerTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.textDark,
    },
    resetText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.primary,
    },
    content: {
      flex: 1,
      alignItems: 'center',
      paddingTop: rs.lg,
    },
    contentInner: {
      width: '100%',
      maxWidth: columnMax,
      paddingHorizontal: pad,
    },
    filterOption: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: rs.md,
      paddingHorizontal: rs.md,
      borderRadius: scale(12),
      marginBottom: rs.sm + scale(4),
      backgroundColor: colors.white,
      borderWidth: 1,
      borderColor: colors.greyBorder,
    },
    filterOptionSelected: {
      borderColor: colors.primary,
      backgroundColor: colors.primaryLightBg,
    },
    filterIconWrap: {
      width: scale(40),
      height: scale(40),
      borderRadius: scale(20),
      backgroundColor: colors.greyLight,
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
      color: colors.primary,
    },
    filterCount: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.textMuted,
    },
    filterCountSelected: {
      color: colors.primary,
    },
    footer: {
      padding: rs.lg,
      paddingBottom: scale(32),
      backgroundColor: colors.white,
      borderTopWidth: 1,
      borderTopColor: colors.greyBorder,
      alignItems: 'center',
    },
    footerInner: {
      width: '100%',
      maxWidth: columnMax,
    },
  });
}

export default function FilterMessagesScreen({ navigation }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createFilterMessagesStyles);
  const [selected, setSelected] = useState('all');

  const handleApply = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{t('filterMessages.title')}</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.resetText}>{t('filterMessages.reset')}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.contentInner}>
          {FILTER_KEYS.map((opt) => (
            <TouchableOpacity
              key={opt.key}
              style={[
                styles.filterOption,
                selected === opt.key && styles.filterOptionSelected,
              ]}
              onPress={() => setSelected(opt.key)}
              activeOpacity={0.7}
            >
              <View style={styles.filterIconWrap}>
                <Ionicons
                  name={opt.icon}
                  size={scale(24)}
                  color={selected === opt.key ? colors.primary : colors.textLight}
                />
              </View>
              <Text
                style={[
                  styles.filterLabel,
                  selected === opt.key && styles.filterLabelSelected,
                ]}
              >
                {t(`filterMessages.${opt.key}`)}
              </Text>
              <Text
                style={[
                  styles.filterCount,
                  selected === opt.key && styles.filterCountSelected,
                ]}
              >
                {opt.count}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.footer}>
        <View style={styles.footerInner}>
          <ActionButton title={t('filterMessages.apply')} onPress={handleApply} />
        </View>
      </View>
    </SafeAreaView>
  );
}
