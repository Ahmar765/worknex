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
import { colors, rspacing, scale } from '../constants/theme';

const SPECIALTIES = [
  { icon: 'scale-outline', title: 'Derecho Civil', desc: 'Denuncias, herencias y disputas familiares.' },
  { icon: 'briefcase-outline', title: 'Derecho Laboral', desc: 'Despidos injustificados y revisión de contratos.' },
  { icon: 'business-outline', title: 'Constitución de Empresas', desc: 'Registro legal, estatutos y trámites de notaría.' },
  { icon: 'document-text-outline', title: 'Contratos Comerciales', desc: 'Acuerdos con proveedores, socios y clientes.' },
  { icon: 'create-outline', title: 'Propiedad Intelectual', desc: 'Registro de marcas, patentes y derechos de autor.' },
];

export default function LegalServicesScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('natural');

  const handleSpecialty = (specialty) => {
    navigation.navigate('NewPublication', {
      specialty: specialty.title,
      category: 'Legal',
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Servicios Legales</Text>
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'natural' && styles.tabActive]}
          onPress={() => setActiveTab('natural')}
        >
          <Text style={[styles.tabText, activeTab === 'natural' && styles.tabTextActive]}>
            Persona Natural
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'company' && styles.tabActive]}
          onPress={() => setActiveTab('company')}
        >
          <Text style={[styles.tabText, activeTab === 'company' && styles.tabTextActive]}>
            Empresa
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionTitle}>Selecciona una especialidad</Text>
        <Text style={styles.sectionDesc}>
          Encuentra el experto legal adecuado para tus necesidades específicas.
        </Text>

        {SPECIALTIES.map((item, i) => (
          <TouchableOpacity
            key={i}
            style={styles.serviceCard}
            onPress={() => handleSpecialty(item)}
          >
            <View style={styles.serviceIcon}>
              <Ionicons name={item.icon} size={24} color={colors.primary} />
            </View>
            <View style={styles.serviceText}>
              <Text style={styles.serviceTitle}>{item.title}</Text>
              <Text style={styles.serviceDesc}>{item.desc}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
          </TouchableOpacity>
        ))}

        <View style={styles.helpSection}>
          <Text style={styles.helpTitle}>¿No encuentras lo que buscas?</Text>
          <Text style={styles.helpDesc}>
            Contáctanos para una consulta personalizada
          </Text>
          <TouchableOpacity>
            <Text style={styles.helpLink}>Solicitar ayuda</Text>
          </TouchableOpacity>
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
    paddingHorizontal: rspacing.screen,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.greyBorder,
  },
  headerTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 18,
    color: colors.textDark,
    marginLeft: 16,
  },
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: rspacing.screen,
    paddingVertical: 16,
    gap: 12,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: colors.greyLight,
  },
  tabActive: { backgroundColor: colors.primary },
  tabText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: 14,
    color: colors.textDark,
  },
  tabTextActive: { color: colors.white },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: rspacing.screen, paddingBottom: scale(100) },
  sectionTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 18,
    color: colors.textDark,
    marginBottom: 8,
  },
  sectionDesc: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 14,
    color: colors.textLight,
    marginBottom: 24,
  },
  serviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.greyBorder,
  },
  serviceIcon: { marginRight: 16 },
  serviceText: { flex: 1 },
  serviceTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 16,
    color: colors.textDark,
    marginBottom: 4,
  },
  serviceDesc: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 13,
    color: colors.textLight,
    lineHeight: 18,
  },
  helpSection: {
    marginTop: 32,
    padding: 20,
    backgroundColor: colors.primaryLightBg,
    borderRadius: 16,
  },
  helpTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 16,
    color: colors.textDark,
    marginBottom: 8,
  },
  helpDesc: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 14,
    color: colors.textLight,
    marginBottom: 12,
  },
  helpLink: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: 14,
    color: colors.primary,
  },
});
