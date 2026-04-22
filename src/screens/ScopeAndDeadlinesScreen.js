import React, { useMemo, useState } from 'react';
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
import ActionButton from '../components/ActionButton';
import { colors, scale } from '../constants/theme';
import useResponsiveStyles from '../hooks/useResponsiveStyles';

const DELIVERY_IDS = ['urgent', 'short', 'medium', 'define'];

function createScopeAndDeadlinesStyles(layout) {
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
      paddingVertical: rs.lg,
      borderBottomWidth: 1,
      borderBottomColor: colors.greyBorder,
    },
    headerTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.textDark,
      marginLeft: rs.md,
      flex: 1,
    },
    scroll: { flex: 1 },
    scrollContent: { flexGrow: 1, alignItems: 'center', paddingBottom: scale(100) },
    scrollColumn: { width: '100%', maxWidth: columnMax, alignSelf: 'center' },
    sectionTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.textDark,
      marginBottom: rs.sm,
    },
    sectionDesc: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textLight,
      lineHeight: scale(22),
      marginBottom: rs.md,
    },
    textArea: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textDark,
      backgroundColor: colors.white,
      borderWidth: 1,
      borderColor: colors.greyBorder,
      borderRadius: scale(12),
      padding: rs.md,
      minHeight: scale(100),
      textAlignVertical: 'top',
      marginBottom: rs.lg,
    },
    deliverableRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.sm,
      paddingVertical: rs.sm,
      borderBottomWidth: 1,
      borderBottomColor: colors.greyBorder,
    },
    deliverableText: {
      flex: 1,
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textDark,
    },
    deliverableInput: {
      flex: 1,
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textDark,
    },
    addButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.sm,
      paddingVertical: rs.md,
      marginBottom: rs.lg,
    },
    addButtonText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.sm,
      color: colors.primary,
    },
    radioRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: scale(14),
      gap: rs.sm,
    },
    radioRowActive: {},
    radio: {
      width: scale(24),
      height: scale(24),
      borderRadius: scale(12),
      borderWidth: 2,
      borderColor: colors.greyLight,
    },
    radioActive: {
      borderColor: colors.primary,
      backgroundColor: colors.primary,
    },
    radioContent: { flex: 1 },
    radioLabel: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textDark,
    },
    radioDesc: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.xs,
      color: colors.textLight,
      marginTop: scale(2),
    },
    optionalLabel: { marginTop: rs.sm },
    optionalText: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textMuted,
    },
    uploadArea: {
      borderWidth: 2,
      borderColor: colors.greyBorder,
      borderStyle: 'dashed',
      borderRadius: scale(12),
      padding: scale(32),
      alignItems: 'center',
      marginTop: rs.lg,
    },
    uploadText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.sm,
      color: colors.textDark,
      marginBottom: rs.xs,
    },
    uploadSubtext: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.xs,
      color: colors.textMuted,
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

export default function ScopeAndDeadlinesScreen({ navigation, route }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createScopeAndDeadlinesStyles);
  const [objective, setObjective] = useState('');
  const [deliverables, setDeliverables] = useState(() => [t('scopeDeadlines.defaultDeliverable')]);
  const [deliverableInput, setDeliverableInput] = useState('');
  const [deliveryOption, setDeliveryOption] = useState('urgent');

  const deliveryOptions = useMemo(
    () =>
      DELIVERY_IDS.map((id) => ({
        id,
        label: t(`scopeDeadlines.${id}`),
        desc: t(`scopeDeadlines.${id}Desc`),
      })),
    [t],
  );

  const addDeliverable = () => {
    const trimmed = deliverableInput.trim();
    if (trimmed) {
      setDeliverables([...deliverables, trimmed]);
      setDeliverableInput('');
    }
  };

  const removeDeliverable = (index) => {
    setDeliverables(deliverables.filter((_, i) => i !== index));
  };

  const handleReview = () => {
    navigation.navigate('RequestSummary', {
      ...route?.params,
      objective,
      deliverables,
      deliveryOption,
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={scale(24)} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('scopeDeadlines.title')}</Text>
        <TouchableOpacity>
          <Ionicons name="help-circle-outline" size={scale(24)} color={colors.textDark} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.scrollColumn}>
          <Text style={styles.sectionTitle}>{t('scopeDeadlines.objectiveTitle')}</Text>
          <Text style={styles.sectionDesc}>{t('scopeDeadlines.objectiveDesc')}</Text>
          <TextInput
            style={styles.textArea}
            value={objective}
            onChangeText={setObjective}
            placeholder={t('scopeDeadlines.objectivePh')}
            placeholderTextColor={colors.textMuted}
            multiline
            numberOfLines={4}
          />

          <Text style={styles.sectionTitle}>{t('scopeDeadlines.deliverablesTitle')}</Text>
          {deliverables.map((item, i) => (
            <View key={i} style={styles.deliverableRow}>
              <Ionicons name="checkmark-circle" size={scale(20)} color={colors.green} />
              <Text style={styles.deliverableText}>{item}</Text>
              <TouchableOpacity onPress={() => removeDeliverable(i)}>
                <Ionicons name="close-circle" size={scale(20)} color={colors.textMuted} />
              </TouchableOpacity>
            </View>
          ))}
          <View style={styles.deliverableRow}>
            <TextInput
              style={styles.deliverableInput}
              value={deliverableInput}
              onChangeText={setDeliverableInput}
              placeholder={t('scopeDeadlines.deliverablePh')}
              placeholderTextColor={colors.textMuted}
              onSubmitEditing={addDeliverable}
            />
            <TouchableOpacity onPress={addDeliverable}>
              <Ionicons name="close-circle" size={scale(20)} color={colors.textMuted} />
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.addButton} onPress={() => addDeliverable()}>
            <Ionicons name="add" size={scale(20)} color={colors.primary} />
            <Text style={styles.addButtonText}>{t('scopeDeadlines.addDeliverable')}</Text>
          </TouchableOpacity>

          <Text style={styles.sectionTitle}>{t('scopeDeadlines.deliveryTitle')}</Text>
          {deliveryOptions.map((opt) => (
            <TouchableOpacity
              key={opt.id}
              style={[styles.radioRow, deliveryOption === opt.id && styles.radioRowActive]}
              onPress={() => setDeliveryOption(opt.id)}
            >
              <View style={[styles.radio, deliveryOption === opt.id && styles.radioActive]} />
              <View style={styles.radioContent}>
                <Text style={styles.radioLabel}>{opt.label}</Text>
                <Text style={styles.radioDesc}>{opt.desc}</Text>
              </View>
            </TouchableOpacity>
          ))}

          <Text style={[styles.sectionTitle, styles.optionalLabel]}>
            {t('scopeDeadlines.attachmentsTitle')}{' '}
            <Text style={styles.optionalText}>{t('scopeDeadlines.attachmentsOptional')}</Text>
          </Text>
          <TouchableOpacity style={styles.uploadArea}>
            <Text style={styles.uploadText}>{t('scopeDeadlines.uploadTap')}</Text>
            <Text style={styles.uploadSubtext}>{t('scopeDeadlines.uploadHint')}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <ActionButton title={t('scopeDeadlines.review')} onPress={handleReview} />
      </View>
    </SafeAreaView>
  );
}
