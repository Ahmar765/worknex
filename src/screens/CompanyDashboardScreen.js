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
import { colors, rspacing } from '../constants/theme';

const STATS = [
  { value: '12', label: 'Solicitudes publicadas' },
  { value: '8', label: 'Propuestas recibidas' },
  { icon: 'shield-checkmark', label: 'Estado Verificado', hasCheck: true },
];

const SERVICES = [
  { icon: 'briefcase', title: 'Marketplace', subtitle: 'Contratación y Ofertas' },
  { icon: 'shield-checkmark', title: 'Seguros', subtitle: 'Cobertura Laboral' },
  { icon: 'cash', title: 'Financiamiento', subtitle: 'Préstamos Rápidos' },
  { icon: 'business', title: 'Suministros', subtitle: 'Tienda de Equipo' },
];

export default function CompanyDashboardScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.avatar} />
            <View>
              <Text style={styles.roleLabel}>
                Operando como Empresa - Cliente
              </Text>
              <Text style={styles.welcome}>Bienvenido, Carlos</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.notifButton}>
            <Ionicons name="notifications" size={24} color={colors.textDark} />
            <View style={styles.notifBadge} />
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          {STATS.map((stat, i) => (
            <View key={i} style={styles.statCard}>
              {stat.icon ? (
                <View style={styles.statIconWrapper}>
                  <Ionicons name={stat.icon} size={24} color={colors.primary} />
                  {stat.hasCheck && (
                    <Ionicons
                      name="checkmark-circle"
                      size={16}
                      color={colors.primary}
                      style={styles.statCheck}
                    />
                  )}
                </View>
              ) : (
                <Text style={styles.statValue}>{stat.value}</Text>
              )}
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.primaryAction}>
          <Ionicons name="add" size={22} color={colors.white} />
          <Text style={styles.primaryActionText}>Publicar nueva solicitud</Text>
        </TouchableOpacity>

        {/* Services */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Servicios</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>Ver todo</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.servicesGrid}>
            {SERVICES.map((service, i) => (
              <TouchableOpacity key={i} style={styles.serviceCard}>
                <View style={styles.serviceIcon}>
                  <Ionicons
                    name={service.icon}
                    size={28}
                    color={colors.primary}
                  />
                </View>
                <Text style={styles.serviceTitle}>{service.title}</Text>
                <Text style={styles.serviceSubtitle}>{service.subtitle}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Verify Profile Card */}
        <View style={styles.verifyCard}>
          <Text style={styles.verifyTitle}>
            Verifica tu perfil para mayor confianza
          </Text>
          <Text style={styles.verifyDesc}>
            Aumenta tu reputación y accede a mejores candidatos verificados.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: rspacing.screen,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.greyLight,
  },
  roleLabel: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 12,
    color: colors.textMuted,
    marginBottom: 2,
  },
  welcome: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 20,
    color: colors.textDark,
  },
  notifButton: {
    position: 'relative',
  },
  notifBadge: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.red,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.greyBorder,
  },
  statValue: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 24,
    color: colors.textDark,
    marginBottom: 4,
  },
  statIconWrapper: {
    position: 'relative',
    marginBottom: 4,
  },
  statCheck: {
    position: 'absolute',
    bottom: -4,
    right: -4,
  },
  statLabel: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 12,
    color: colors.textLight,
  },
  primaryAction: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    marginBottom: 32,
  },
  primaryActionText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: 16,
    color: colors.white,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 18,
    color: colors.textDark,
  },
  seeAll: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: 14,
    color: colors.primary,
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  serviceCard: {
    width: '48%',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.greyBorder,
  },
  serviceIcon: {
    marginBottom: 12,
  },
  serviceTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 16,
    color: colors.textDark,
    marginBottom: 4,
  },
  serviceSubtitle: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 12,
    color: colors.textLight,
  },
  verifyCard: {
    backgroundColor: colors.logoNavy,
    borderRadius: 16,
    padding: 20,
  },
  verifyTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 18,
    color: colors.white,
    marginBottom: 8,
  },
  verifyDesc: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
});
