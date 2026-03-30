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
import { colors, rspacing, rfonts, scale } from '../constants/theme';

const STATS = [
  { value: '12', label: 'Propuestas', sublabel: '+2 esta semana' },
  { value: '3', label: 'Respuestas', sublabel: 'Pendientes de leer' },
  { value: 'Premium', label: 'Plan', sublabel: 'Expira en 12 días' },
  { value: '2', label: 'Activos', sublabel: 'Proyectos en curso' },
];

const ACTIVITIES = [
  { action: 'Nueva solicitud en Desarrollo Web', time: 'Hace 2 minutos • Coincide con tu perfil' },
  { action: 'TechSolutions vio tu propuesta', time: 'Hace 1 hora • Propuesta #4828' },
  { action: 'Servicio finalizado con éxito', time: 'Ayer • Cliente: Ana Martínez' },
];

export default function ProviderDashboardScreen({ navigation }) {
  const stackNav = navigation.getParent?.();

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
            <View>
              <Text style={styles.welcome}>Hola, Carlos</Text>
              <View style={styles.roleRow}>
                <Text style={styles.roleLabel}>Proveedor</Text>
                <View style={styles.verifiedBadge}>
                  <Ionicons name="checkmark-circle" size={14} color={colors.green} />
                  <Text style={styles.verifiedText}>Cuenta verificada</Text>
                </View>
              </View>
            </View>
          </View>
          <TouchableOpacity style={styles.notifButton}>
            <Ionicons name="notifications" size={24} color={colors.textDark} />
            <View style={styles.notifBadge} />
          </TouchableOpacity>
        </View>

        {/* Account Status */}
        <View style={styles.accountCard}>
          <Text style={styles.accountCardTitle}>Estado de cuenta</Text>
          <Text style={styles.accountCardDesc}>
            Puedes enviar propuestas y gestionar tus soluciones profesionales sin
            límites.
          </Text>
          <TouchableOpacity>
            <Text style={styles.accountCardLink}>Ver detalles</Text>
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View style={styles.statsGrid}>
          {STATS.map((stat, i) => (
            <TouchableOpacity
              key={i}
              style={styles.statCard}
              onPress={() => {
                if (stat.label === 'Propuestas') stackNav?.navigate('MyProposals');
              }}
              activeOpacity={0.7}
            >
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
              <Text style={styles.statSublabel}>{stat.sublabel}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.primaryAction}
          onPress={() => stackNav?.navigate('OpportunitiesFeed')}
        >
          <Ionicons name="compass" size={20} color={colors.white} />
          <Text style={styles.primaryActionText}>Explorar Oportunidades</Text>
        </TouchableOpacity>
        <Text style={styles.primaryActionSubtext}>
          Encuentra necesidades y ofrece tus soluciones
        </Text>

        {/* Recent Activity */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Actividad reciente</Text>
            <TouchableOpacity onPress={() => stackNav?.navigate('MyProposals')}>
              <Text style={styles.seeAll}>Ver todo</Text>
            </TouchableOpacity>
          </View>
          {ACTIVITIES.map((activity, i) => (
            <View key={i} style={styles.activityCard}>
              <View style={styles.activityDot} />
              <View style={styles.activityContent}>
                <Text style={styles.activityText}>{activity.action}</Text>
                <Text style={styles.activityTime}>{activity.time}</Text>
              </View>
            </View>
          ))}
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
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: rspacing.screen, paddingBottom: scale(100) },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  headerLeft: {},
  welcome: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 22,
    color: colors.textDark,
    marginBottom: 4,
  },
  roleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  roleLabel: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.textLight,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  verifiedText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.sm,
    color: colors.green,
  },
  notifButton: { position: 'relative' },
  notifBadge: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.red,
  },
  accountCard: {
    backgroundColor: colors.logoNavy,
    borderRadius: scale(16),
    padding: rspacing.lg,
    marginBottom: 20,
  },
  accountCardTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.xl,
    color: colors.white,
    marginBottom: 8,
  },
  accountCardDesc: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.md,
    color: 'rgba(255,255,255,0.8)',
    lineHeight: 20,
    marginBottom: 12,
  },
  accountCardLink: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.primaryLight,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    width: '48%',
    backgroundColor: colors.white,
    borderRadius: scale(12),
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
  statLabel: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.textDark,
    marginBottom: 2,
  },
  statSublabel: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textLight,
  },
  primaryAction: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.primary,
    borderRadius: scale(12),
    paddingVertical: 16,
    marginBottom: 8,
  },
  primaryActionText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.lg,
    color: colors.white,
  },
  primaryActionSubtext: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textLight,
    marginBottom: rspacing.lg,
  },
  section: { marginBottom: rspacing.lg },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.xl,
    color: colors.textDark,
  },
  seeAll: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.primary,
  },
  activityCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
    gap: 12,
  },
  activityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
    marginTop: 6,
  },
  activityContent: { flex: 1 },
  activityText: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.md,
    color: colors.textDark,
    marginBottom: 2,
  },
  activityTime: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textLight,
  },
});
