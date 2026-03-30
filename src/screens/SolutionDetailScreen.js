import React from 'react';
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

const TAGS = ['UI Design', 'IOS Mobile', 'Figma', 'E-commerce'];
const SCOPE_ITEMS = [
  'User research y análisis de usuarios actuales',
  'Análisis competitivo de apps similares',
  'Rediseño completo de flujos clave (Home, Catálogo, Detalle Producto, Checkout)',
  'Prototipado interactivo de alta fidelidad para testing',
];
const DELIVERABLES = [
  'Archivo fuente editable en Figma',
  'Guía de estilos (Design System)',
  'Recursos exportables (iconos, ilustraciones)',
];

export default function SolutionDetailScreen({ navigation, route }) {
  const opportunity = route?.params?.opportunity || {};
  const projectName = opportunity.title || 'Desarrollo de App E-commerce';

  const handleSendProposal = () => {
    navigation.navigate('SendProposal', { projectName, opportunity });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detalle de Solución</Text>
        <View style={styles.headerRight}>
          <TouchableOpacity>
            <Ionicons name="share-outline" size={24} color={colors.textDark} />
          </TouchableOpacity>
          <TouchableOpacity>
            <Ionicons name="ellipsis-vertical" size={24} color={colors.textDark} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.budgetCard}>
          <View style={styles.avatarPlaceholder} />
          <View style={styles.budgetInfo}>
            <Text style={styles.budgetLabel}>Presupuesto de referencia</Text>
            <Text style={styles.budgetValue}>$1,500 - $3,000</Text>
          </View>
        </View>

        <View style={styles.attributes}>
          <View style={styles.attr}>
            <Ionicons name="time-outline" size={16} color={colors.textLight} />
            <Text style={styles.attrText}>Publicado hace 2h</Text>
          </View>
          <View style={styles.attr}>
            <Ionicons name="location-outline" size={16} color={colors.textLight} />
            <Text style={styles.attrText}>Remoto</Text>
          </View>
          <View style={styles.attr}>
            <Ionicons name="trending-up-outline" size={16} color={colors.textLight} />
            <Text style={styles.attrText}>Exp. Intermedia</Text>
          </View>
        </View>

        <View style={styles.clientSection}>
          <Text style={styles.clientName}>TechSolutions Inc.</Text>
          <Text style={styles.clientDesc}>Desarrollo de Software & E-commerce</Text>
          <View style={styles.rating}>
            <Ionicons name="star" size={14} color="#F59E0B" />
            <Text style={styles.ratingText}>4.9 (12 Jobs)</Text>
          </View>
        </View>

        <View style={styles.tags}>
          {TAGS.map((tag, i) => (
            <View key={i} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Condiciones Generales</Text>
          <Text style={styles.sectionText}>Tipo de compromiso: Service Profesional</Text>
          <Text style={styles.sectionText}>Forma de pago: A definir en propuesta</Text>
          <Text style={styles.sectionText}>Inicio estimado: Inmediato</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Objetivo</Text>
          <Text style={styles.sectionText}>
            Buscamos un experto en UX/UI para modernizar nuestra aplicación de
            ventas iOS, mejorar tasas de conversión, actualizar la identidad
            visual y entregar una experiencia fluida, minimalista y centrada en
            el usuario.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Alcance del Proyecto</Text>
          {SCOPE_ITEMS.map((item, i) => (
            <View key={i} style={styles.listItem}>
              <Ionicons name="checkmark-circle" size={18} color={colors.green} />
              <Text style={styles.listText}>{item}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Entregables Finales</Text>
          {DELIVERABLES.map((item, i) => (
            <View key={i} style={styles.listItem}>
              <Ionicons name="checkmark-circle" size={18} color={colors.green} />
              <Text style={styles.listText}>{item}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <ActionButton title="Enviar Propuesta" onPress={handleSendProposal} />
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
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.greyBorder,
  },
  headerTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.xl,
    color: colors.textDark,
    marginLeft: 16,
    flex: 1,
  },
  headerRight: { flexDirection: 'row', gap: 16 },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: rspacing.screen, paddingBottom: scale(100) },
  budgetCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: scale(16),
    padding: rspacing.lg,
    marginTop: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.greyBorder,
  },
  avatarPlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.greyLight,
    marginRight: 16,
  },
  budgetInfo: {},
  budgetLabel: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textLight,
    marginBottom: 4,
  },
  budgetValue: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.xl,
    color: colors.textDark,
  },
  attributes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginBottom: 20,
  },
  attr: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  attrText: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 13,
    color: colors.textLight,
  },
  clientSection: { marginBottom: 16 },
  clientName: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.xl,
    color: colors.textDark,
    marginBottom: 4,
  },
  clientDesc: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.md,
    color: colors.textLight,
    marginBottom: 8,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  ratingText: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 13,
    color: colors.textLight,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: rspacing.lg,
  },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: colors.primaryLightBg,
  },
  tagText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: 13,
    color: colors.primary,
  },
  section: { marginBottom: rspacing.lg },
  sectionTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.lg,
    color: colors.textDark,
    marginBottom: 12,
  },
  sectionText: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.md,
    color: colors.textLight,
    lineHeight: 22,
    marginBottom: 8,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 8,
  },
  listText: {
    flex: 1,
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.md,
    color: colors.textLight,
    lineHeight: 20,
  },
  footer: {
    padding: rspacing.lg,
    paddingBottom: 32,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.greyBorder,
  },
});
