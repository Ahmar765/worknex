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

const SERVICE_KEYS = ['web', 'mobile', 'security', 'support', 'data', 'cloud', 'blockchain'];
const SERVICE_ICONS = [
  'globe-outline',
  'phone-portrait-outline',
  'shield-outline',
  'headset-outline',
  'analytics-outline',
  'cloud-outline',
  'link-outline',
];

function createServiceCategoryDetailStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  const columnMax = Math.min(layout.width - pad * 2, 600);
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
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
    tabActive: {
      backgroundColor: colors.primary,
    },
    tabText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.sm,
      color: colors.textDark,
    },
    tabTextActive: {
      color: colors.white,
    },
    scroll: { flex: 1 },
    scrollContent: { flexGrow: 1, alignItems: 'center', paddingBottom: scale(100) },
    scrollColumn: { width: '100%', maxWidth: columnMax, alignSelf: 'center' },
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
    serviceIcon: {
      marginRight: rs.md,
    },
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
  });
}

export default function ServiceCategoryDetailScreen({ navigation, route }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createServiceCategoryDetailStyles);
  const [activeTab, setActiveTab] = useState('natural');
  const title = route?.params?.title || 'IT & Desarrollo';

  const services = useMemo(
    () =>
      SERVICE_KEYS.map((key, i) => ({
        key,
        icon: SERVICE_ICONS[i],
        title: t(`categoryDetail.${key}`),
        desc: t(`categoryDetail.${key}Desc`),
      })),
    [t],
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={scale(24)} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{title}</Text>
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'natural' && styles.tabActive]}
          onPress={() => setActiveTab('natural')}
        >
          <Text style={[styles.tabText, activeTab === 'natural' && styles.tabTextActive]}>
            {t('categoryDetail.natural')}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'company' && styles.tabActive]}
          onPress={() => setActiveTab('company')}
        >
          <Text style={[styles.tabText, activeTab === 'company' && styles.tabTextActive]}>
            {t('categoryDetail.company')}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.scrollColumn}>
          {services.map((service) => (
            <TouchableOpacity key={service.key} style={styles.serviceCard}>
              <View style={styles.serviceIcon}>
                <Ionicons name={service.icon} size={scale(24)} color={colors.primary} />
              </View>
              <View style={styles.serviceText}>
                <Text style={styles.serviceTitle}>{service.title}</Text>
                <Text style={styles.serviceDesc}>{service.desc}</Text>
              </View>
              <Ionicons name="chevron-forward" size={scale(20)} color={colors.textMuted} />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
