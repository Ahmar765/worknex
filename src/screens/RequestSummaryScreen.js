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
import { colors, rspacing, rfonts, scale } from '../constants/theme';

const SAMPLE_OBJECTIVE = 'Desarrollo de plataforma e-commerce para venta minorista con enfoque en conversión móvil y gestión de inventario en tiempo real.';
const SAMPLE_DELIVERABLES = [
  'Integración de pasarela de pagos (Webpay, Stripe)',
  'Diseño UX/UI responsive y sistema de diseño',
  'Panel de administración para gestión de stock',
];

const darkTheme = {
  background: '#1a1d2e',
  card: '#252836',
  cardAlt: '#2d3142',
  text: '#ffffff',
  textMuted: '#a0aec0',
  accent: '#60a5fa',
  accentBlue: '#3b82f6',
  green: '#34d399',
  border: '#374151',
};

export default function RequestSummaryScreen({ navigation, route }) {
  const [confirmed, setConfirmed] = useState(false);
  const params = route?.params || {};
  const objective = params.objective || SAMPLE_OBJECTIVE;
  const deliverables = params.deliverables?.length ? params.deliverables : SAMPLE_DELIVERABLES;

  const handlePublish = () => {
    if (!confirmed) return;
    navigation.navigate('RequestSuccess');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={darkTheme.text} />
        </TouchableOpacity>
        <View style={styles.headerTitleRow}>
          <Ionicons name="sparkles" size={22} color={darkTheme.accent} />
          <Text style={styles.headerTitle}>Resumen de la Solicitud</Text>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.date}>
          Revisado el <Text style={styles.dateHighlight}>24 Oct, 2023</Text>
        </Text>

        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <Ionicons name="flag" size={20} color={darkTheme.accent} />
            <Text style={styles.sectionTitle}>Objetivo del Servicio</Text>
          </View>
          <Text style={styles.sectionText}>{objective}</Text>
        </View>

        <View style={styles.card}>
          <Text style={[styles.sectionTitle, { marginBottom: 12 }]}>Alcance</Text>
          {deliverables.map((item, i) => (
            <View key={i} style={styles.deliverableRow}>
              <View style={styles.checkCircle}>
                <Ionicons name="checkmark" size={14} color={darkTheme.green} />
              </View>
              <Text style={styles.deliverableText}>{item}</Text>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <View style={[styles.sectionHeader, { marginBottom: 0 }]}>
            <View style={styles.dollarIcon}>
              <Text style={styles.dollarSign}>$</Text>
            </View>
            <Text style={[styles.sectionTitle, { marginBottom: 0 }]}>Presupuesto Estimado</Text>
          </View>
          <View style={styles.budgetRow}>
            <View style={styles.budgetBox}>
              <Text style={styles.budgetLabel}>CLP (Pesos)</Text>
              <Text style={styles.budgetValue}>$1.200.000</Text>
            </View>
            <View style={styles.budgetBox}>
              <Text style={styles.budgetLabel}>UF (Aprox.)</Text>
              <Text style={styles.budgetValue}>~32.5 UF</Text>
            </View>
          </View>
        </View>

        <View style={styles.disclaimer}>
          <Ionicons name="hardware-chip" size={24} color={darkTheme.accent} />
          <Text style={styles.disclaimerText}>
            Generado por Worknex AI. Este resumen se basa en la información
            proporcionada por el solicitante y sirve como referencia inicial para
            la publicación. El solicitante puede revisar, editar o ampliar este
            contenido antes y después de publicar.
          </Text>
        </View>

        <View style={styles.footerContent}>
          <TouchableOpacity
            style={styles.checkboxRow}
            onPress={() => setConfirmed(!confirmed)}
          >
            <View style={[styles.checkbox, confirmed && styles.checkboxChecked]}>
              {confirmed && <Ionicons name="checkmark" size={14} color={darkTheme.background} />}
            </View>
            <Text style={styles.checkboxLabel}>
              He revisado los detalles generados
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.publishButton, !confirmed && styles.buttonDisabled]}
            onPress={handlePublish}
            disabled={!confirmed}
          >
            <Ionicons name="create" size={20} color="#ffffff" />
            <Text style={styles.publishButtonText}>Publicar Solicitud</Text>
            <Ionicons name="arrow-forward" size={20} color="#ffffff" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: darkTheme.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: rspacing.screen,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: darkTheme.border,
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginLeft: 16,
  },
  headerTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 18,
    color: darkTheme.text,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: rspacing.screen, paddingBottom: 40 },
  date: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 14,
    color: darkTheme.textMuted,
    marginTop: 20,
    marginBottom: 24,
  },
  dateHighlight: {
    color: darkTheme.accent,
    fontFamily: 'Quicksand_600SemiBold',
  },
  card: {
    backgroundColor: darkTheme.card,
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  sectionTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 16,
    color: darkTheme.text,
  },
  sectionText: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 14,
    color: darkTheme.text,
    lineHeight: 22,
  },
  deliverableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: darkTheme.cardAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deliverableText: {
    flex: 1,
    fontFamily: 'Quicksand_500Medium',
    fontSize: 14,
    color: darkTheme.text,
  },
  dollarIcon: {
    width: 28,
    height: 28,
    borderRadius: 6,
    backgroundColor: 'rgba(96, 165, 250, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dollarSign: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 14,
    color: darkTheme.accent,
  },
  budgetRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  budgetBox: {
    flex: 1,
    backgroundColor: darkTheme.cardAlt,
    borderRadius: 10,
    padding: 16,
  },
  budgetLabel: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 12,
    color: darkTheme.textMuted,
    marginBottom: 8,
  },
  budgetValue: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 18,
    color: darkTheme.text,
  },
  disclaimer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    backgroundColor: '#1e3a5f',
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
  },
  disclaimerText: {
    flex: 1,
    fontFamily: 'Quicksand_500Medium',
    fontSize: 14,
    color: darkTheme.text,
    lineHeight: 22,
  },
  footerContent: {
    marginTop: 8,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: darkTheme.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: darkTheme.accent,
    borderColor: darkTheme.accent,
  },
  checkboxLabel: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 14,
    color: darkTheme.textMuted,
  },
  publishButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 16,
    backgroundColor: colors.primary,
    borderRadius: 12,
  },
  publishButtonText: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 16,
    color: '#ffffff',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
});
