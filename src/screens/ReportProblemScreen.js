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
import { colors, rspacing, rfonts, scale } from '../constants/theme';

const PROBLEM_TYPES = [
  { key: 'deadlines', label: 'Incumplimiento de plazos' },
  { key: 'scope', label: 'Diferencias en el alcance acordado' },
  { key: 'communication', label: 'Falta de respuesta / comunicación' },
  { key: 'quality', label: 'Calidad del servicio / entregables' },
  { key: 'other', label: 'Otro motivo' },
];

export default function ReportProblemScreen({ navigation, route }) {
  const [selected, setSelected] = useState('deadlines');
  const projectName = route?.params?.projectName || 'Rediseño de Identidad Corporativa';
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
          <Ionicons name="chevron-back" size={24} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Reportar un problema</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.projectCard}>
          <Text style={styles.projectTitle}>{projectName}</Text>
          <Text style={styles.orderId}>Orden {orderId}</Text>
        </View>

        <Text style={styles.sectionTitle}>
          ¿Qué tipo de problema estás experimentando?
        </Text>

        {PROBLEM_TYPES.map((opt) => (
          <TouchableOpacity
            key={opt.key}
            style={styles.optionRow}
            onPress={() => setSelected(opt.key)}
            activeOpacity={0.7}
          >
            <View style={[
              styles.radioOuter,
              selected === opt.key && styles.radioOuterSelected,
            ]}>
              {selected === opt.key && <View style={styles.radioInner} />}
            </View>
            <Text style={[
              styles.optionLabel,
              selected === opt.key && styles.optionLabelSelected,
            ]}>
              {opt.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <ActionButton
          title="Siguiente →"
          onPress={handleNext}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: rspacing.screen,
    paddingVertical: rspacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.greyBorder,
  },
  headerTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.xl,
    color: colors.textDark,
    marginLeft: rspacing.md,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: rspacing.screen, paddingBottom: scale(100) },
  projectCard: {
    backgroundColor: colors.white,
    borderRadius: scale(16),
    padding: rspacing.lg,
    marginTop: rspacing.lg,
    marginBottom: rspacing.xl,
    borderWidth: 1,
    borderColor: colors.greyBorder,
  },
  projectTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.lg,
    color: colors.textDark,
    marginBottom: 4,
  },
  orderId: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textLight,
  },
  sectionTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.lg,
    color: colors.textDark,
    marginBottom: rspacing.lg,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: rspacing.md,
    gap: rspacing.md,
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
    fontSize: rfonts.lg,
    color: colors.textDark,
  },
  optionLabelSelected: {
    fontFamily: 'Quicksand_600SemiBold',
    color: colors.primary,
  },
  footer: {
    padding: rspacing.screen,
    paddingBottom: scale(32),
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.greyBorder,
  },
});
