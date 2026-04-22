import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ActionButton from '../components/ActionButton';
import { colors, scale } from '../constants/theme';
import useResponsiveStyles from '../hooks/useResponsiveStyles';

const MAX_OFFER_CHARS = 500;
const COVERAGE_KEYS = ['remote', 'onsite', 'hybrid'];
const CURRENCY_OPTIONS = ['CLP', 'UF'];

function createEditProfileStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  const columnMax = Math.min(layout.width - pad * 2, 600);
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F5F5F5' },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: pad,
      paddingVertical: rs.md,
      backgroundColor: colors.white,
      borderBottomWidth: 1,
      borderBottomColor: colors.greyBorder,
    },
    headerTitle: {
      flex: 1,
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.textDark,
      marginLeft: rs.md,
    },
    saveHeaderText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.primary,
    },
    keyboardView: { flex: 1 },
    scroll: { flex: 1 },
    scrollContent: {
      flexGrow: 1,
      alignItems: 'center',
      paddingTop: rs.lg,
      paddingBottom: scale(100),
    },
    scrollColumn: { width: '100%', maxWidth: columnMax, alignSelf: 'center' },
    profileSection: {
      alignItems: 'center',
      paddingVertical: rs.xl,
      marginBottom: rs.lg,
      backgroundColor: colors.white,
      borderRadius: scale(16),
    },
    avatar: {
      width: scale(80),
      height: scale(80),
      borderRadius: scale(40),
      backgroundColor: colors.greyLight,
      marginBottom: rs.md,
    },
    userName: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xxl,
      color: colors.textDark,
      marginBottom: scale(4),
    },
    userRole: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textLight,
      marginBottom: scale(4),
    },
    userLocation: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textMuted,
    },
    card: {
      backgroundColor: colors.white,
      borderRadius: scale(16),
      padding: rs.lg,
      marginBottom: rs.lg,
    },
    sectionHeader: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.sm,
      color: colors.textMuted,
      marginBottom: rs.md,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    offerInput: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.lg,
      color: colors.textDark,
      backgroundColor: colors.background,
      borderWidth: 1,
      borderColor: colors.greyBorder,
      borderRadius: scale(12),
      padding: rs.md,
      minHeight: scale(120),
      textAlignVertical: 'top',
    },
    charCount: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textMuted,
      marginTop: rs.sm,
    },
    input: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.lg,
      color: colors.textDark,
      backgroundColor: colors.background,
      borderWidth: 1,
      borderColor: colors.greyBorder,
      borderRadius: scale(12),
      padding: rs.md,
      marginBottom: rs.md,
    },
    inputLast: { marginBottom: 0 },
    currencyRow: {
      flexDirection: 'row',
      gap: rs.sm,
      marginBottom: rs.md,
    },
    currencyBtn: {
      paddingHorizontal: rs.lg,
      paddingVertical: rs.sm,
      borderRadius: scale(8),
      borderWidth: 1,
      borderColor: colors.greyBorder,
    },
    currencyBtnSelected: {
      backgroundColor: colors.primaryLightBg,
      borderColor: colors.primary,
    },
    currencyText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textDark,
    },
    currencyTextSelected: { color: colors.primary },
    rateLabel: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textLight,
      marginBottom: rs.sm,
    },
    rateInput: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.hero,
      color: colors.textDark,
      backgroundColor: colors.background,
      borderWidth: 1,
      borderColor: colors.greyBorder,
      borderRadius: scale(12),
      padding: rs.md,
      marginBottom: rs.sm,
    },
    rateHint: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.xs,
      color: colors.textMuted,
    },
    coverageRow: {
      flexDirection: 'row',
      gap: rs.sm,
      marginBottom: rs.md,
    },
    coverageBtn: {
      flex: 1,
      paddingVertical: rs.sm,
      borderRadius: scale(8),
      borderWidth: 1,
      borderColor: colors.greyBorder,
      alignItems: 'center',
    },
    coverageBtnSelected: {
      backgroundColor: colors.primaryLightBg,
      borderColor: colors.primary,
    },
    coverageText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.sm,
      color: colors.textDark,
    },
    coverageTextSelected: { color: colors.primary },
    locationLabel: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textLight,
      marginBottom: scale(4),
    },
    locationValue: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textDark,
      marginBottom: rs.md,
    },
    mapBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.sm,
      paddingVertical: rs.sm,
    },
    mapBtnText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.primary,
    },
    saveButton: { width: '100%', marginTop: rs.sm },
  });
}

export default function EditProfileScreen({ navigation }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createEditProfileStyles);
  const [commercialOffer, setCommercialOffer] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('https://linkedin.com/in/usuario');
  const [websiteUrl, setWebsiteUrl] = useState('https://miweb.com');
  const [currency, setCurrency] = useState('CLP');
  const [baseRate, setBaseRate] = useState('25000');
  const [coverage, setCoverage] = useState('onsite');
  const [location, setLocation] = useState('Santiago, Chile');

  const handleSave = () => {
    navigation.goBack();
  };

  const coverageOptions = useMemo(
    () => COVERAGE_KEYS.map((key) => ({ key, label: t(`editProfile.coverage.${key}`) })),
    [t],
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={scale(24)} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('editProfile.title')}</Text>
        <TouchableOpacity onPress={handleSave}>
          <Text style={styles.saveHeaderText}>{t('editProfile.save')}</Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.scrollColumn}>
            <View style={styles.profileSection}>
              <View style={styles.avatar} />
              <Text style={styles.userName}>{t('editProfile.userName')}</Text>
              <Text style={styles.userRole}>{t('editProfile.userRole')}</Text>
              <Text style={styles.userLocation}>{location}</Text>
            </View>

            <View style={styles.card}>
              <Text style={styles.sectionHeader}>{t('editProfile.commercial')}</Text>
              <TextInput
                style={styles.offerInput}
                value={commercialOffer}
                onChangeText={setCommercialOffer}
                placeholder={t('editProfile.offerPlaceholder')}
                placeholderTextColor={colors.textMuted}
                multiline
                numberOfLines={5}
                maxLength={MAX_OFFER_CHARS}
              />
              <Text style={styles.charCount}>{commercialOffer.length}/{MAX_OFFER_CHARS}</Text>
            </View>

            <View style={styles.card}>
              <Text style={styles.sectionHeader}>{t('editProfile.links')}</Text>
              <TextInput
                style={styles.input}
                value={linkedinUrl}
                onChangeText={setLinkedinUrl}
                placeholder={t('editProfile.linkedinPh')}
                placeholderTextColor={colors.textMuted}
                keyboardType="url"
              />
              <TextInput
                style={[styles.input, styles.inputLast]}
                value={websiteUrl}
                onChangeText={setWebsiteUrl}
                placeholder={t('editProfile.websitePh')}
                placeholderTextColor={colors.textMuted}
                keyboardType="url"
              />
            </View>

            <View style={styles.card}>
              <Text style={styles.sectionHeader}>{t('editProfile.rates')}</Text>
              <View style={styles.currencyRow}>
                {CURRENCY_OPTIONS.map((opt) => (
                  <TouchableOpacity
                    key={opt}
                    style={[styles.currencyBtn, currency === opt && styles.currencyBtnSelected]}
                    onPress={() => setCurrency(opt)}
                  >
                    <Text style={[styles.currencyText, currency === opt && styles.currencyTextSelected]}>
                      {opt}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
              <Text style={styles.rateLabel}>{t('editProfile.rateLabel')}</Text>
              <TextInput
                style={styles.rateInput}
                value={baseRate}
                onChangeText={setBaseRate}
                placeholder="0"
                placeholderTextColor={colors.textMuted}
                keyboardType="numeric"
              />
              <Text style={styles.rateHint}>{t('editProfile.rateHint')}</Text>
            </View>

            <View style={styles.card}>
              <Text style={styles.sectionHeader}>{t('editProfile.coverageTitle')}</Text>
              <View style={styles.coverageRow}>
                {coverageOptions.map((opt) => (
                  <TouchableOpacity
                    key={opt.key}
                    style={[styles.coverageBtn, coverage === opt.key && styles.coverageBtnSelected]}
                    onPress={() => setCoverage(opt.key)}
                  >
                    <Text style={[styles.coverageText, coverage === opt.key && styles.coverageTextSelected]}>
                      {opt.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
              <Text style={styles.locationLabel}>{t('editProfile.locationLabel')}</Text>
              <Text style={styles.locationValue}>{location}</Text>
              <TouchableOpacity style={styles.mapBtn}>
                <Ionicons name="location" size={scale(20)} color={colors.primary} />
                <Text style={styles.mapBtnText}>{t('editProfile.mapBtn')}</Text>
              </TouchableOpacity>
            </View>

            <ActionButton
              title={t('editProfile.saveButton')}
              onPress={handleSave}
              style={styles.saveButton}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
