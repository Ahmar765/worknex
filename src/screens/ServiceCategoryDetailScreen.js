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

const SERVICES = [
  { icon: 'globe-outline', title: 'Desarrollo Web', desc: 'Sitios corporativos, E-commerce, Landing pages.' },
  { icon: 'phone-portrait-outline', title: 'App Móviles', desc: 'IOS, Android, Flutter, React Native.' },
  { icon: 'shield-outline', title: 'Ciberseguridad', desc: 'Auditorías, Protección de datos, Pentesting.' },
  { icon: 'headset-outline', title: 'Soporte Técnico', desc: 'Helpdesk, Mantenimiento de hardware, Redes.' },
  { icon: 'analytics-outline', title: 'Data Science & AI', desc: 'Machine Learning, Análisis de datos, Big Data.' },
  { icon: 'cloud-outline', title: 'Cloud Computing', desc: 'AWS, Azure, Google Cloud, DevOps.' },
  { icon: 'link-outline', title: 'Blockchain', desc: 'Smart Contracts, DApps, Criptomonedas.' },
];

export default function ServiceCategoryDetailScreen({ navigation, route }) {
  const [activeTab, setActiveTab] = useState('natural');
  const title = route?.params?.title || 'IT & Desarrollo';

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{title}</Text>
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
        {SERVICES.map((service, i) => (
          <TouchableOpacity key={i} style={styles.serviceCard}>
            <View style={styles.serviceIcon}>
              <Ionicons name={service.icon} size={24} color={colors.primary} />
            </View>
            <View style={styles.serviceText}>
              <Text style={styles.serviceTitle}>{service.title}</Text>
              <Text style={styles.serviceDesc}>{service.desc}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
          </TouchableOpacity>
        ))}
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
  tabActive: {
    backgroundColor: colors.primary,
  },
  tabText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: 14,
    color: colors.textDark,
  },
  tabTextActive: {
    color: colors.white,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: rspacing.screen, paddingBottom: scale(100) },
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
  serviceIcon: {
    marginRight: 16,
  },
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
});
