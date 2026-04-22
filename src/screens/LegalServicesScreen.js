import React, { useMemo, useState } from 'react';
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

const SPECIALTY_KEYS = [
  { key: 'civil', icon: 'scale-outline' },
  { key: 'labor', icon: 'briefcase-outline' },
  { key: 'incorporation', icon: 'business-outline' },
  { key: 'commercial', icon: 'document-text-outline' },
  { key: 'ip', icon: 'create-outline' },
];

function createLegalServicesStyles(layout) {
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
    tabs: {
      flexDirection: 'row',
      paddingHorizontal: pad,
      paddingVertical: rs.md,
      gap: rs.sm,
    },
    tab: {
      flex: 1,
      paddingVertical: rs.sm,
      borderRadius: scale(12),
      alignItems: 'center',
      backgroundColor: colors.greyLight,
    },
    tabActive: { backgroundColor: colors.primary },
    tabText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.sm,
      color: colors.textDark,
    },
    tabTextActive: { color: colors.white },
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
      marginBottom: rs.lg,
    },
    serviceCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.white,
      borderRadius: scale(12),
      padding: rs.md,
      marginBottom: rs.sm,
      borderWidth: 1,
      borderColor: colors.greyBorder,
    },
    serviceIcon: { marginRight: rs.md },
    serviceText: { flex: 1 },
    serviceTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.md,
      color: colors.textDark,
      marginBottom: rs.xs,
    },
    serviceDesc: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: scale(13),
      color: colors.textLight,
      lineHeight: scale(18),
    },
    helpSection: {
      marginTop: scale(32),
      padding: rs.lg,
      backgroundColor: colors.primaryLightBg,
      borderRadius: scale(16),
    },
    helpTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.md,
      color: colors.textDark,
      marginBottom: rs.sm,
    },
    helpDesc: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textLight,
      marginBottom: rs.sm,
    },
    helpLink: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.sm,
      color: colors.primary,
    },
  });
}

export default function LegalServicesScreen({ navigation }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createLegalServicesStyles);
  const [activeTab, setActiveTab] = useState('natural');

  const specialties = useMemo(
    () =>
      SPECIALTY_KEYS.map((s) => ({
        ...s,
        title: t(`legalServices.${s.key}`),
        desc: t(`legalServices.${s.key}Desc`),
      })),
    [t],
  );

  const handleSpecialty = (specialty) => {
    navigation.navigate('NewPublication', {
      specialtyKey: specialty.key,
      category: 'Legal',
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={scale(24)} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('legalServices.title')}</Text>
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'natural' && styles.tabActive]}
          onPress={() => setActiveTab('natural')}
        >
          <Text style={[styles.tabText, activeTab === 'natural' && styles.tabTextActive]}>
            {t('legalServices.natural')}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'company' && styles.tabActive]}
          onPress={() => setActiveTab('company')}
        >
          <Text style={[styles.tabText, activeTab === 'company' && styles.tabTextActive]}>
            {t('legalServices.company')}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.scrollColumn}>
          <Text style={styles.sectionTitle}>{t('legalServices.sectionTitle')}</Text>
          <Text style={styles.sectionDesc}>{t('legalServices.sectionDesc')}</Text>

          {specialties.map((item, i) => (
            <TouchableOpacity
              key={i}
              style={styles.serviceCard}
              onPress={() => handleSpecialty(item)}
            >
              <View style={styles.serviceIcon}>
                <Ionicons name={item.icon} size={scale(24)} color={colors.primary} />
              </View>
              <View style={styles.serviceText}>
                <Text style={styles.serviceTitle}>{item.title}</Text>
                <Text style={styles.serviceDesc}>{item.desc}</Text>
              </View>
              <Ionicons name="chevron-forward" size={scale(20)} color={colors.textMuted} />
            </TouchableOpacity>
          ))}

          <View style={styles.helpSection}>
            <Text style={styles.helpTitle}>{t('legalServices.helpTitle')}</Text>
            <Text style={styles.helpDesc}>{t('legalServices.helpDesc')}</Text>
            <TouchableOpacity>
              <Text style={styles.helpLink}>{t('legalServices.helpLink')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
