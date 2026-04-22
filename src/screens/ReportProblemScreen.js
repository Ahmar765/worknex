import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ActionButton from '../components/ActionButton';
import { colors, scale } from '../constants/theme';
import { useTranslation } from 'react-i18next';
import useResponsiveStyles from '../hooks/useResponsiveStyles';

const PROBLEM_KEYS = ['deadlines', 'scope', 'communication', 'quality', 'other'];

function createReportProblemStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  const columnMax = Math.min(layout.width - pad * 2, 600);
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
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
    scrollColumn: { width: '100%', maxWidth: columnMax, alignSelf: 'center' },
    projectCard: {
      backgroundColor: colors.white,
      borderRadius: scale(16),
      padding: rs.lg,
      marginTop: rs.lg,
      marginBottom: rs.xl,
      borderWidth: 1,
      borderColor: colors.greyBorder,
    },
    projectTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.textDark,
      marginBottom: scale(4),
    },
    orderId: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textLight,
    },
    sectionTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.textDark,
      marginBottom: rs.lg,
    },
    optionRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: rs.md,
      gap: rs.md,
    },
    radioOuter: {
      width: scale(22),
      height: scale(22),
      borderRadius: scale(11),
      borderWidth: 2,
      borderColor: colors.greyLight,
      alignItems: 'center',
      justifyContent: 'center',
    },
    radioOuterSelected: { borderColor: colors.primary },
    radioInner: {
      width: scale(12),
      height: scale(12),
      borderRadius: scale(6),
      backgroundColor: colors.primary,
    },
    optionLabel: {
      flex: 1,
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.lg,
      color: colors.textDark,
    },
    optionLabelSelected: {
      fontFamily: 'Quicksand_600SemiBold',
      color: colors.primary,
    },
    footer: {
      padding: pad,
      paddingBottom: scale(32),
      backgroundColor: colors.white,
      borderTopWidth: 1,
      borderTopColor: colors.greyBorder,
    },
  });
}

export default function ReportProblemScreen({ navigation, route }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createReportProblemStyles);
  const [selected, setSelected] = useState('deadlines');
  const projectName = route?.params?.projectName || t('serviceOrder.reportProjectSample');
  const orderId = route?.params?.orderId || 'WWNX-9821';

  const handleNext = () => {
    navigation.navigate('ReportDetails', {
      projectName,
      orderId,
      problemType: selected,
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={scale(24)} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('reportProblem.title')}</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.scrollColumn}>
          <View style={styles.projectCard}>
            <Text style={styles.projectTitle}>{projectName}</Text>
            <Text style={styles.orderId}>{t('reportProblem.order', { id: orderId })}</Text>
          </View>

          <Text style={styles.sectionTitle}>{t('reportProblem.section')}</Text>

          {PROBLEM_KEYS.map((key) => (
            <TouchableOpacity
              key={key}
              style={styles.optionRow}
              onPress={() => setSelected(key)}
              activeOpacity={0.7}
            >
              <View style={[
                styles.radioOuter,
                selected === key && styles.radioOuterSelected,
              ]}>
                {selected === key && <View style={styles.radioInner} />}
              </View>
              <Text style={[
                styles.optionLabel,
                selected === key && styles.optionLabelSelected,
              ]}>
                {t(`reportProblem.${key}`)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <ActionButton
          title={t('reportProblem.next')}
          onPress={handleNext}
        />
      </View>
    </SafeAreaView>
  );
}
