import React from 'react';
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
import { colors, rspacing, rfonts, scale } from '../constants/theme';

const CATEGORIES = [
  { id: 'it', icon: 'code-slash', title: 'IT & Desarrollo', screen: 'ServiceCategoryDetail' },
  { id: 'legal', icon: 'document-text', title: 'Legal', screen: 'LegalServices' },
  { id: 'accounting', icon: 'calculator', title: 'Contabilidad' },
  { id: 'insurance', icon: 'shield-checkmark', title: 'Seguros' },
  { id: 'finance', icon: 'cash', title: 'Finanzas' },
  { id: 'supplies', icon: 'cube', title: 'Suministros' },
];

export default function ServiceCategoriesScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        {navigation.canGoBack() ? (
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={24} color={colors.textDark} />
          </TouchableOpacity>
        ) : (
          <View style={{ width: 24 }} />
        )}
        <Text style={styles.headerTitle}>Categorías de Servicio</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color={colors.textMuted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar servicios..."
            placeholderTextColor={colors.textMuted}
          />
        </View>

        <Text style={styles.sectionTitle}>Explorar categorías</Text>
        <Text style={styles.sectionDesc}>
          Elige una categoría para solicitar una cotización o encontrar
          soluciones. Ajustaremos las opciones según tu perfil (Natural o
          Empresa).
        </Text>

        <View style={styles.verifyCard}>
          <Ionicons name="checkmark-circle" size={40} color={colors.primary} />
          <View style={styles.verifyCardText}>
            <Text style={styles.verifyCardTitle}>Verificación</Text>
            <Text style={styles.verifyCardDesc}>
              Actívala para desbloquear funciones avanzadas y operar con mayor
              seguridad.
            </Text>
          </View>
          <ActionButton title="Verificar" onPress={() => {}} style={styles.verifyButton} />
        </View>

        <View style={styles.categoriesGrid}>
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={styles.categoryCard}
              onPress={() => {
                if (cat.screen) {
                  const stackNav = navigation.getParent?.() || navigation;
                  stackNav.navigate?.(cat.screen, {
                    categoryId: cat.id,
                    title: cat.title,
                  });
                }
              }}
            >
              <View style={styles.categoryIcon}>
                <Ionicons name={cat.icon} size={28} color={colors.primary} />
              </View>
              <Text style={styles.categoryTitle}>{cat.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.viewAll}>
          <Text style={styles.viewAllText}>Ver todos</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: rspacing.screen,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.greyBorder,
  },
  headerTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.xl,
    color: colors.textDark,
    marginLeft: 16,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: rspacing.screen, paddingBottom: scale(100) },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.white,
    borderRadius: scale(12),
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginTop: 20,
    marginBottom: rspacing.lg,
    borderWidth: 1,
    borderColor: colors.greyBorder,
  },
  searchInput: {
    flex: 1,
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.lg,
    color: colors.textDark,
  },
  sectionTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.xl,
    color: colors.textDark,
    marginBottom: 8,
  },
  sectionDesc: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.md,
    color: colors.textLight,
    lineHeight: 22,
    marginBottom: rspacing.lg,
  },
  verifyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryLightBg,
    borderRadius: scale(16),
    padding: rspacing.lg,
    marginBottom: rspacing.lg,
    flexWrap: 'wrap',
    gap: 12,
  },
  verifyCardText: { flex: 1, minWidth: 180 },
  verifyCardTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.xl,
    color: colors.textDark,
    marginBottom: 4,
  },
  verifyCardDesc: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.md,
    color: colors.textLight,
    lineHeight: 20,
  },
  verifyButton: {
    minWidth: 100,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  categoryCard: {
    width: '48%',
    backgroundColor: colors.white,
    borderRadius: scale(12),
    padding: rspacing.lg,
    borderWidth: 1,
    borderColor: colors.greyBorder,
  },
  categoryIcon: {
    marginBottom: 12,
  },
  categoryTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.lg,
    color: colors.textDark,
  },
  viewAll: {
    marginTop: rspacing.lg,
    alignItems: 'center',
  },
  viewAllText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.lg,
    color: colors.primary,
  },
});
