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
import { colors, rspacing, rfonts, scale } from '../constants/theme';

const FILTERS = [
  { key: 'Todo', label: 'Todo', icon: null },
  { key: 'Ubicación', label: 'Ubicación', icon: 'location-outline' },
  { key: 'Certificación', label: 'Certificación', icon: 'checkmark-circle-outline' },
  { key: 'Presupuesto', label: 'Presupuesto', icon: 'cash-outline' },
];

const OPPORTUNITIES = [
  {
    company: 'TechGlobal',
    initials: null,
    location: 'Madrid Centro',
    time: 'Hace 2h',
    status: 'Verificada',
    statusType: 'verified',
    title: 'Instalación Eléctrica Industrial',
    tags: [
      { label: 'Certificación SEC', color: 'primary', icon: 'checkmark-circle' },
      { label: 'Industrial', color: 'grey' },
    ],
    budgetLabel: 'Presupuesto estimado del cliente',
    budget: '$250 - $400',
    budgetUnit: '/ proyecto',
  },
  {
    company: 'ServiRed Corp',
    initials: 'SV',
    location: 'Pozuelo',
    time: 'Hace 4h',
    status: null,
    title: 'Mantenimiento de Servidores',
    tags: [
      { label: 'Cisco CCNA', color: 'purple' },
      { label: 'IT', color: 'grey' },
    ],
    budgetLabel: 'Presupuesto estimado del cliente',
    budget: '$350 - $500',
    budgetUnit: '/ visita',
  },
  {
    company: 'Constructora Norte',
    initials: null,
    location: 'Alcobendas',
    time: 'Hace 5h',
    status: 'Nueva',
    statusType: 'new',
    title: 'Fontanería para Edificio Comercial',
    tags: [
      { label: 'Fontanería', color: 'grey', icon: 'construct-outline' },
      { label: 'Presencial', color: 'grey', icon: 'location-outline' },
    ],
    budgetLabel: 'Presupuesto estimado del cliente',
    budget: '$800',
    budgetUnit: '/ precio fijo',
  },
];

export default function OpportunitiesFeedScreen({ navigation }) {
  const [activeFilter, setActiveFilter] = useState('Todo');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Feed de Oportunidades</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.headerIcon}>
            <Ionicons name="search" size={24} color={colors.textDark} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerIcon}>
            <Ionicons name="notifications" size={24} color={colors.textDark} />
            <View style={styles.notifBadge} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.greeting}>Hola, Roberto 👋</Text>
        <Text style={styles.subGreeting}>12 nuevas propuestas para ti</Text>

        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color={colors.textMuted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar por título, habilidad o empresa..."
            placeholderTextColor={colors.textMuted}
          />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filtersScroll}
          contentContainerStyle={styles.filtersContent}
        >
          <TouchableOpacity style={styles.filterIconBtn}>
            <Ionicons name="options-outline" size={22} color={colors.textDark} />
          </TouchableOpacity>
          {FILTERS.map((f) => (
            <TouchableOpacity
              key={f.key}
              style={[styles.filterChip, activeFilter === f.key && styles.filterChipActive]}
              onPress={() => setActiveFilter(f.key)}
            >
              {f.icon && (
                <Ionicons
                  name={f.icon}
                  size={14}
                  color={activeFilter === f.key ? colors.white : colors.textDark}
                  style={styles.filterChipIcon}
                />
              )}
              <Text style={[styles.filterText, activeFilter === f.key && styles.filterTextActive]}>
                {f.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {OPPORTUNITIES.map((opp, i) => (
          <View key={i} style={styles.opportunityCard}>
            <View style={styles.cardTopRow}>
              <View style={styles.companyRow}>
                <View style={[styles.avatar, opp.initials && styles.avatarWithInitials]}>
                  {opp.initials ? (
                    <Text style={styles.avatarInitials}>{opp.initials}</Text>
                  ) : null}
                </View>
                <View style={styles.companyInfo}>
                  <Text style={styles.oppCompany}>{opp.company}</Text>
                  <Text style={styles.oppMeta}>
                    {opp.location} • {opp.time}
                  </Text>
                </View>
              </View>
              {opp.status && (
                <View
                  style={[
                    styles.statusTag,
                    opp.statusType === 'verified' ? styles.statusVerified : styles.statusNew,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusTagText,
                      opp.statusType === 'verified' ? styles.statusVerifiedText : styles.statusNewText,
                    ]}
                  >
                    {opp.status}
                  </Text>
                </View>
              )}
            </View>

            <Text style={styles.oppTitle}>{opp.title}</Text>

            <View style={styles.tagsRow}>
              {opp.tags.map((tag, j) => (
                <View
                  key={j}
                  style={[
                    styles.tag,
                    tag.color === 'primary' && styles.tagPrimary,
                    tag.color === 'purple' && styles.tagPurple,
                    tag.color === 'grey' && styles.tagGrey,
                  ]}
                >
                  {tag.icon && (
                    <Ionicons
                      name={tag.icon}
                      size={12}
                      color={
                        tag.color === 'primary'
                          ? colors.primary
                          : tag.color === 'purple'
                          ? '#7C3AED'
                          : colors.textLight
                      }
                      style={styles.tagIcon}
                    />
                  )}
                  <Text
                    style={[
                      styles.tagText,
                      tag.color === 'primary' && styles.tagTextPrimary,
                      tag.color === 'purple' && styles.tagTextPurple,
                      tag.color === 'grey' && styles.tagTextGrey,
                    ]}
                  >
                    {tag.label}
                  </Text>
                </View>
              ))}
            </View>

            <View style={styles.budgetSection}>
              <Text style={styles.budgetLabel}>{opp.budgetLabel}</Text>
              <Text style={styles.budgetValue}>
                {opp.budget}
                <Text style={styles.budgetUnit}> {opp.budgetUnit}</Text>
              </Text>
            </View>

            <View style={styles.oppActions}>
              <TouchableOpacity
                style={styles.detailsBtn}
                onPress={() => navigation.navigate('SolutionDetail', { opportunity: opp })}
              >
                <Text style={styles.detailsBtnText}>Ver detalles</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.proposalBtn}
                onPress={() => navigation.navigate('SolutionDetail', { opportunity: opp })}
              >
                <Text style={styles.proposalBtnText}>Enviar propuesta</Text>
                <Ionicons name="send" size={16} color={colors.white} />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: rspacing.screen,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.greyBorder,
  },
  headerTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.xl,
    color: colors.textDark,
  },
  headerIcons: { flexDirection: 'row', gap: 16 },
  headerIcon: { position: 'relative' },
  notifBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.red,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: rspacing.screen, paddingBottom: scale(100) },
  greeting: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 22,
    color: colors.textDark,
    marginTop: 20,
    marginBottom: 4,
  },
  subGreeting: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.lg,
    color: colors.textDark,
    marginBottom: 20,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.white,
    borderRadius: scale(12),
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: colors.greyBorder,
  },
  searchInput: {
    flex: 1,
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.lg,
    color: colors.textDark,
  },
  filtersScroll: { marginBottom: rspacing.lg },
  filtersContent: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingRight: rspacing.screen },
  filterIconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.greyLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: colors.greyLight,
  },
  filterChipActive: { backgroundColor: colors.primary },
  filterChipIcon: { marginRight: 6 },
  filterText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.textDark,
  },
  filterTextActive: { color: colors.white },
  opportunityCard: {
    backgroundColor: colors.white,
    borderRadius: scale(16),
    padding: rspacing.lg,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.greyBorder,
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  companyRow: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.greyLight,
    marginRight: 12,
  },
  avatarWithInitials: {
    backgroundColor: '#D4A574',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.md,
    color: colors.white,
  },
  companyInfo: { flex: 1 },
  oppCompany: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.md,
    color: colors.textDark,
    marginBottom: 2,
  },
  oppMeta: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textLight,
  },
  statusTag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: scale(12),
  },
  statusVerified: { backgroundColor: colors.primaryLightBg },
  statusNew: { backgroundColor: colors.greyLight },
  statusTagText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.sm,
  },
  statusVerifiedText: { color: colors.green },
  statusNewText: { color: colors.textLight },
  oppTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.lg,
    color: colors.textDark,
    marginBottom: 12,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  tagPrimary: { backgroundColor: colors.primaryLightBg },
  tagPurple: { backgroundColor: '#EDE9FE' },
  tagGrey: { backgroundColor: colors.greyLight },
  tagIcon: { marginRight: 4 },
  tagText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.sm,
  },
  tagTextPrimary: { color: colors.primary },
  tagTextPurple: { color: '#7C3AED' },
  tagTextGrey: { color: colors.textLight },
  budgetSection: { marginBottom: 16 },
  budgetLabel: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textLight,
    marginBottom: 4,
  },
  budgetValue: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.lg,
    color: colors.textDark,
  },
  budgetUnit: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.md,
    color: colors.textLight,
  },
  oppActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  detailsBtn: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  detailsBtnText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.primary,
  },
  proposalBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: scale(12),
    backgroundColor: colors.primary,
  },
  proposalBtnText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.white,
  },
});
