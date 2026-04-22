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

const MODALITY_KEYS = ['remote', 'onsite', 'hybrid'];

function createNewPublicationStyles(layout) {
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
    },
    progress: {
      paddingHorizontal: pad,
      paddingVertical: rs.md,
    },
    progressBar: {
      height: scale(6),
      backgroundColor: colors.greyBorder,
      borderRadius: scale(3),
      overflow: 'hidden',
      marginBottom: rs.sm,
    },
    progressFill: {
      height: '100%',
      backgroundColor: colors.primary,
      borderRadius: scale(3),
    },
    progressText: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textMuted,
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
      marginBottom: rs.lg,
    },
    modalityTabs: {
      flexDirection: 'row',
      gap: rs.sm,
      marginBottom: rs.lg,
    },
    modalityTab: {
      flex: 1,
      paddingVertical: rs.sm,
      borderRadius: scale(12),
      alignItems: 'center',
      backgroundColor: colors.greyLight,
    },
    modalityTabActive: { backgroundColor: colors.primary },
    modalityTabText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.sm,
      color: colors.textDark,
    },
    modalityTabTextActive: { color: colors.white },
    inputGroup: { marginBottom: rs.lg },
    label: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.sm,
      color: colors.textDark,
      marginBottom: rs.sm,
    },
    addressRow: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.white,
      borderWidth: 1,
      borderColor: colors.greyBorder,
      borderRadius: scale(12),
      paddingHorizontal: rs.md,
      paddingVertical: scale(14),
      gap: rs.sm,
    },
    addressInput: {
      flex: 1,
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textDark,
    },
    addressDetail: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.xs,
      color: colors.textLight,
      marginTop: rs.sm,
    },
    divider: {
      height: 1,
      backgroundColor: colors.greyBorder,
      marginVertical: rs.lg,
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
    radioLabel: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textDark,
      flex: 1,
    },
    rangeInputs: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.sm,
    },
    rangeInput: {
      width: scale(60),
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textDark,
      backgroundColor: colors.white,
      borderWidth: 1,
      borderColor: colors.greyBorder,
      borderRadius: scale(8),
      paddingHorizontal: rs.md,
      paddingVertical: rs.sm,
      textAlign: 'center',
    },
    rangeDash: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textMuted,
    },
    rangeUnit: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.sm,
      color: colors.textLight,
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

export default function NewPublicationScreen({ navigation, route }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createNewPublicationStyles);
  const [modality, setModality] = useState('onsite');
  const [address, setAddress] = useState('Av. Apoquindo 4500, Las Condes');
  const [addressDetail, setAddressDetail] = useState('Las Condes, Región Metropolitana');
  const [budgetOption, setBudgetOption] = useState('range');
  const [budgetMin, setBudgetMin] = useState('13');
  const [budgetMax, setBudgetMax] = useState('13');
  const [noReference, setNoReference] = useState(false);

  const specialty = route?.params?.specialty || 'Servicio';

  const modalityOptions = useMemo(
    () => MODALITY_KEYS.map((key) => ({ key, label: t(`editProfile.coverage.${key}`) })),
    [t],
  );

  const handleContinue = () => {
    navigation.navigate('ScopeAndDeadlines', {
      specialty,
      modality,
      address,
      addressDetail,
      budgetOption,
      budgetMin,
      budgetMax,
      noReference,
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={scale(24)} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('newPublication.title')}</Text>
      </View>

      <View style={styles.progress}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '50%' }]} />
        </View>
        <Text style={styles.progressText}>{t('newPublication.step')}</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.scrollColumn}>
          <Text style={styles.sectionTitle}>{t('newPublication.locationTitle')}</Text>
          <Text style={styles.sectionDesc}>{t('newPublication.locationDesc')}</Text>

          <View style={styles.modalityTabs}>
            {modalityOptions.map((m) => (
              <TouchableOpacity
                key={m.key}
                style={[styles.modalityTab, modality === m.key && styles.modalityTabActive]}
                onPress={() => setModality(m.key)}
              >
                <Text style={[styles.modalityTabText, modality === m.key && styles.modalityTabTextActive]}>
                  {m.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>{t('newPublication.addressLabel')}</Text>
            <View style={styles.addressRow}>
              <TextInput
                style={styles.addressInput}
                value={address}
                onChangeText={setAddress}
                placeholder={t('newPublication.addressPh')}
              />
              <TouchableOpacity>
                <Ionicons name="create-outline" size={scale(20)} color={colors.primary} />
              </TouchableOpacity>
            </View>
            <Text style={styles.addressDetail}>{addressDetail}</Text>
          </View>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>{t('newPublication.budgetTitle')}</Text>
          <Text style={styles.sectionDesc}>{t('newPublication.budgetDesc')}</Text>

          <TouchableOpacity
            style={[styles.radioRow, budgetOption === 'less' && styles.radioRowActive]}
            onPress={() => setBudgetOption('less')}
          >
            <View style={[styles.radio, budgetOption === 'less' && styles.radioActive]} />
            <Text style={styles.radioLabel}>{t('newPublication.lessThan')}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.radioRow, budgetOption === 'range' && styles.radioRowActive]}
            onPress={() => setBudgetOption('range')}
          >
            <View style={[styles.radio, budgetOption === 'range' && styles.radioActive]} />
            <Text style={styles.radioLabel}>{t('newPublication.between')}</Text>
            <View style={styles.rangeInputs}>
              <TextInput
                style={styles.rangeInput}
                value={budgetMin}
                onChangeText={setBudgetMin}
                placeholder="13"
              />
              <Text style={styles.rangeDash}>–</Text>
              <TextInput
                style={styles.rangeInput}
                value={budgetMax}
                onChangeText={setBudgetMax}
                placeholder="13"
              />
              <Text style={styles.rangeUnit}>UF</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.radioRow, budgetOption === 'more' && styles.radioRowActive]}
            onPress={() => setBudgetOption('more')}
          >
            <View style={[styles.radio, budgetOption === 'more' && styles.radioActive]} />
            <Text style={styles.radioLabel}>{t('newPublication.moreThan')}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.radioRow, budgetOption === 'none' && styles.radioRowActive]}
            onPress={() => setBudgetOption('none')}
          >
            <View style={[styles.radio, budgetOption === 'none' && styles.radioActive]} />
            <Text style={styles.radioLabel}>{t('newPublication.noReferenceRadio')}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <ActionButton title={t('newPublication.continue')} onPress={handleContinue} />
      </View>
    </SafeAreaView>
  );
}
