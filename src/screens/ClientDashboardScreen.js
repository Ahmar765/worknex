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
  { value: '3', label: 'Solicitudes', sublabel: 'Activas ahora' },
  { value: '12', label: 'Propuestas', sublabel: '+2 esta semana', sublabel2: 'Recibidas' },
  { value: '8', label: 'Documentos', sublabel: 'Biblio. & Marketplace.' },
  { value: '5', label: 'Servicios activos', sublabel: 'En progreso' },
];

const ACTIVITIES = [
  { user: 'Juan P.', action: 'envió una propuesta', project: 'Desarrollador Senior React', time: 'Hace 2h' },
  { action: 'Acción requerida: Contrato', project: 'Diseñador UI/UX - Pendiente firma', type: 'action' },
  { user: 'María G.', action: 'agendó reunión', project: 'Marketing Manager - Llamada', time: 'Reciente' },
  { user: null, action: 'Servicio finalizado con éxito', project: 'Cliente: Ana Martínez', time: 'Ayer', type: 'completed' },
];

export default function ClientDashboardScreen({ navigation }) {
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
              <Text style={styles.welcome}>Bienvenido, Carlos</Text>
              <Text style={styles.company}>Tech Solutions SpA</Text>
              <View style={styles.verifiedBadge}>
                <Ionicons name="checkmark-circle" size={14} color={colors.green} />
                <Text style={styles.verifiedText}>Cuenta verificada</Text>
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
          <View style={styles.accountCardIcons}>
            <Ionicons name="shield-checkmark" size={20} color={colors.primary} />
            <Ionicons name="person" size={20} color={colors.primary} />
            <Ionicons name="briefcase" size={20} color={colors.primary} />
          </View>
          <Text style={styles.accountCardTitle}>Estado de cuenta</Text>
          <Text style={styles.accountCardDesc}>
            Puedes publicar solicitudes de servicio y recibir propuestas.
          </Text>
          <TouchableOpacity>
            <Text style={styles.accountCardLink}>Ver detalles</Text>
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View style={styles.statsGrid}>
          {STATS.map((stat, i) => (
            <View key={i} style={styles.statCard}>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
              <Text style={styles.statSublabel}>{stat.sublabel}</Text>
              {stat.sublabel2 && (
                <Text style={styles.statSublabel2}>{stat.sublabel2}</Text>
              )}
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.primaryAction}>
          <Ionicons name="add" size={22} color={colors.white} />
          <Text style={styles.primaryActionText}>Nueva Solicitud</Text>
        </TouchableOpacity>
        <Text style={styles.primaryActionSubtext}>
          Publica una necesidad y recibe propuestas
        </Text>

        {/* Recent Activity */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Actividad reciente</Text>
            <TouchableOpacity onPress={() => navigation.getParent()?.navigate('Search')}>
              <Text style={styles.seeAll}>Ver todo</Text>
            </TouchableOpacity>
          </View>
          {ACTIVITIES.map((activity, i) => (
            <TouchableOpacity
              key={i}
              style={styles.activityCard}
              onPress={() => {
                if (activity.type === 'completed') {
                  navigation.getParent()?.navigate?.('ServiceFinished', { providerName: 'Ana Martínez' });
                } else if (activity.user) {
                  navigation.getParent()?.navigate?.('ProposalDetail', { proposalId: '2049' });
                }
              }}
            >
              <View style={styles.activityDot} />
              <View style={styles.activityContent}>
                <Text style={styles.activityText}>
                  {activity.user && <Text style={styles.activityUser}>{activity.user} </Text>}
                  {activity.action}
                </Text>
                <Text style={styles.activityProject}>{activity.project}</Text>
                {activity.time && (
                  <Text style={styles.activityTime}>{activity.time}</Text>
                )}
              </View>
            </TouchableOpacity>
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
    marginBottom: rspacing.lg,
  },
  headerLeft: {},
  welcome: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.title,
    color: colors.textDark,
    marginBottom: 2,
  },
  company: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.textLight,
    marginBottom: 4,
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
    backgroundColor: colors.white,
    borderRadius: scale(16),
    padding: rspacing.lg,
    marginBottom: rspacing.lg,
    borderWidth: 1,
    borderColor: colors.greyBorder,
  },
  accountCardIcons: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  accountCardTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.xl,
    color: colors.textDark,
    marginBottom: rspacing.sm,
  },
  accountCardDesc: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.md,
    color: colors.textLight,
    lineHeight: scale(20),
    marginBottom: rspacing.md,
  },
  accountCardLink: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.primary,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: rspacing.md,
    marginBottom: rspacing.lg,
  },
  statCard: {
    width: '48%',
    backgroundColor: colors.white,
    borderRadius: scale(12),
    padding: rspacing.md,
    borderWidth: 1,
    borderColor: colors.greyBorder,
  },
  statValue: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.hero,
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
  statSublabel2: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.xs,
    color: colors.textMuted,
    marginTop: 2,
  },
  primaryAction: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: rspacing.sm,
    backgroundColor: colors.primary,
    borderRadius: scale(12),
    paddingVertical: rspacing.md,
    marginBottom: rspacing.sm,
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
    marginBottom: rspacing.md,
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
    marginBottom: rspacing.md,
    gap: rspacing.md,
  },
  activityDot: {
    width: scale(8),
    height: scale(8),
    borderRadius: scale(4),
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
  activityUser: {
    fontFamily: 'Quicksand_600SemiBold',
  },
  activityProject: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textLight,
  },
  activityTime: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.xs,
    color: colors.textMuted,
    marginTop: 2,
  },
});
