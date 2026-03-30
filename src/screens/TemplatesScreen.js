import React, { useState } from 'react';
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
import { colors, scale, rspacing, rfonts } from '../constants/theme';

const TABS = ['Todo', 'Contratos', 'Formularios', 'Legal', 'RRHH'];

const TEMPLATES = [
  {
    id: '1',
    title: 'Contrato de Prestación de Servicios Profesionales',
    subtitle: 'Actualizado 2024',
    price: 'Gratis',
    priceType: 'free',
    badge: 'Popular',
    badgeColor: 'primary',
    iconColor: 'blue',
    features: [
      'Cláusulas de confidencialidad',
      'Honorarios y condiciones',
      'Formatos PDF y Word',
    ],
    action: 'Descargar',
  },
  {
    id: '2',
    title: 'Acuerdo de No Divulgación',
    subtitle: 'Protección de propiedad intelectual',
    price: '5.000 CLP / 0,15 UF',
    priceType: 'paid',
    badge: 'Nuevo',
    badgeColor: 'purple',
    iconColor: 'purple',
    features: [
      'Vigencia personalizable (2 años)',
      'Validez legal internacional',
    ],
    action: 'Adquirir',
  },
  {
    id: '3',
    title: 'Solicitud de Vacaciones',
    subtitle: 'Formulario administrativo',
    price: 'Gratis',
    priceType: 'free',
    badge: null,
    iconColor: 'orange',
    features: [
      'Campos de aprobación automática',
      'Cálculo de días restantes',
    ],
    action: 'Descargar',
  },
];

const ICON_COLORS = {
  blue: colors.primaryLightBg,
  purple: '#EDE9FE',
  orange: '#FFEDD5',
};

const BADGE_STYLES = {
  primary: { bg: colors.primary, text: colors.white },
  purple: { bg: colors.purple, text: colors.white },
};

const PAD = 12;

export default function TemplatesScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('Todo');

  const handlePreview = () => {
    navigation.navigate('DisclaimerModal');
  };

  const handleAction = (template) => {
    if (template.action === 'Adquirir') {
      navigation.navigate('DisclaimerModal');
      // After disclaimer, could navigate to ConfirmPurchase
    } else {
      navigation.navigate('DisclaimerModal');
    }
  };

  const handleAcquire = (template) => {
    navigation.navigate('ConfirmPurchase', { title: template.title, price: 5000 });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Plantillas Worknex</Text>
        <TouchableOpacity style={styles.headerIcon}>
          <Ionicons name="options-outline" size={scale(24)} color={colors.textDark} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchBar}>
        <Ionicons name="search" size={scale(20)} color={colors.textMuted} />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar contratos o formularios..."
          placeholderTextColor={colors.textMuted}
        />
      </View>

      <Text style={styles.subtitle}>
        Descarga documentos legales y plantillas listas para usar.
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabsScroll}
        contentContainerStyle={styles.tabsContent}
      >
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {TEMPLATES.map((t) => (
          <View key={t.id} style={styles.templateCard}>
            <View style={styles.cardTop}>
              <View style={[styles.cardIcon, { backgroundColor: ICON_COLORS[t.iconColor] }]}>
                <Ionicons
                  name={t.iconColor === 'purple' ? 'shield-checkmark' : t.iconColor === 'orange' ? 'folder-open' : 'document-text'}
                  size={scale(24)}
                  color={t.iconColor === 'blue' ? colors.primary : t.iconColor === 'purple' ? colors.purple : colors.orange}
                />
              </View>
              {t.badge && (
                <View style={[styles.cardBadge, { backgroundColor: BADGE_STYLES[t.badgeColor]?.bg || colors.primaryLightBg }]}>
                  <Text style={[styles.badgeText, { color: BADGE_STYLES[t.badgeColor]?.text || colors.primary }]}>
                    {t.badge}
                  </Text>
                </View>
              )}
            </View>
            <Text style={styles.templateTitle}>{t.title}</Text>
            <Text style={styles.templateSubtitle}>{t.subtitle}</Text>
            <Text style={[styles.templatePrice, t.priceType === 'free' && styles.priceFree]}>
              {t.price}
            </Text>
            <Text style={styles.includesTitle}>Lo que incluye</Text>
            {t.features.map((f, i) => (
              <View key={i} style={styles.featureRow}>
                <Ionicons name="checkmark-circle" size={scale(18)} color={colors.primary} />
                <Text style={styles.featureText}>{f}</Text>
              </View>
            ))}
            <View style={styles.actionsRow}>
              <TouchableOpacity style={styles.previewBtn} onPress={handlePreview}>
                <Ionicons name="eye-outline" size={scale(18)} color={colors.textDark} />
                <Text style={styles.previewBtnText}>Vista Previa</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.actionBtn}
                onPress={() => (t.action === 'Adquirir' ? handleAcquire(t) : handleAction(t))}
              >
                <Ionicons
                  name={t.action === 'Adquirir' ? 'bag-outline' : 'download-outline'}
                  size={scale(18)}
                  color={colors.white}
                />
                <Text style={styles.actionBtnText}>{t.action}</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        <View style={styles.footerDisclaimer}>
          <Ionicons name="information-circle-outline" size={scale(20)} color={colors.textMuted} />
          <Text style={styles.disclaimerText}>
            Las plantillas son referenciales y no constituyen asesoría legal.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: PAD,
    paddingVertical: rspacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.greyBorder,
  },
  headerTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.xl,
    color: colors.textDark,
    flex: 1,
  },
  headerIcon: { padding: 4 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: rspacing.sm,
    marginHorizontal: PAD,
    marginTop: rspacing.sm,
    marginBottom: rspacing.md,
    paddingHorizontal: rspacing.md,
    paddingVertical: rspacing.sm,
    backgroundColor: colors.greyBorder,
    borderRadius: scale(12),
  },
  searchInput: {
    flex: 1,
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.lg,
    color: colors.textDark,
  },
  subtitle: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textLight,
    marginHorizontal: PAD,
    marginTop: 2,
    marginBottom: 2,
  },
  tabsScroll: { marginBottom: 0, flexGrow: 0 },
  tabsContent: {
    paddingHorizontal: PAD,
    paddingVertical: 0,
    paddingTop: 0,
    paddingBottom: 0,
    gap: rspacing.xs,
    paddingRight: rspacing.xl,
    alignItems: 'center',
  },
  tab: {
    paddingHorizontal: scale(6),
    paddingVertical: scale(4),
    borderRadius: scale(12),
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.greyBorder,
  },
  tabActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    paddingVertical: scale(10),
  },
  tabText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.xs,
    color: colors.textLight,
  },
  tabTextActive: { color: colors.white },
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: PAD,
    paddingBottom: scale(100),
  },
  templateCard: {
    width: '100%',
    backgroundColor: colors.white,
    borderRadius: scale(16),
    padding: rspacing.lg,
    marginBottom: rspacing.lg,
    borderWidth: 1,
    borderColor: colors.greyBorder,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: rspacing.sm,
  },
  cardIcon: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(10),
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBadge: {
    paddingHorizontal: rspacing.sm,
    paddingVertical: scale(4),
    borderRadius: scale(8),
  },
  badgeText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.xs,
  },
  templateTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.lg,
    color: colors.textDark,
    marginBottom: 4,
  },
  templateSubtitle: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textLight,
    marginBottom: rspacing.sm,
  },
  templatePrice: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.textDark,
    marginBottom: rspacing.md,
  },
  priceFree: { color: colors.primary },
  includesTitle: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.sm,
    color: colors.textDark,
    marginBottom: rspacing.sm,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: rspacing.sm,
    marginBottom: rspacing.xs,
  },
  featureText: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textLight,
    flex: 1,
  },
  actionsRow: { flexDirection: 'row', gap: rspacing.md, marginTop: rspacing.md },
  previewBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: rspacing.xs,
    paddingVertical: rspacing.sm,
    borderRadius: scale(12),
    borderWidth: 1,
    borderColor: colors.greyBorder,
  },
  previewBtnText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.textDark,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: rspacing.xs,
    paddingVertical: rspacing.sm,
    borderRadius: scale(12),
    backgroundColor: colors.primary,
  },
  actionBtnText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.white,
  },
  footerDisclaimer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: rspacing.sm,
    padding: rspacing.md,
    backgroundColor: colors.greyBorder,
    borderRadius: scale(12),
    marginBottom: rspacing.xl,
  },
  disclaimerText: {
    flex: 1,
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textMuted,
  },
});
