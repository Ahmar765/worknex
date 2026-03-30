import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, rspacing, rfonts, scale } from '../constants/theme';

const FILTER_OPTIONS = [
  { key: 'all', label: 'Todos', icon: 'documents-outline', iconColor: colors.primaryDark, count: 12 },
  { key: 'pending', label: 'Acción pendiente', icon: 'chatbubble-arrow-forward-outline', iconColor: colors.orange, count: 3 },
  { key: 'active', label: 'Proyectos activos', icon: 'rocket-outline', iconColor: colors.green, count: 5 },
  { key: 'closed', label: 'Cerrados', icon: 'checkmark-circle', iconColor: colors.primary, count: 4 },
];

const THREADS = [
  {
    id: '1',
    project: 'Desarrollo App iOS',
    status: 'En Progreso',
    statusType: 'active',
    sender: 'Ana García',
    avatar: null,
    snippet: 'Hola, ya subí los archivos al repositorio.',
    time: '10:30 AM',
    actionBanner: 'Acción pendiente: Confirmar hito',
    hasNewMessage: true,
  },
  {
    id: '2',
    project: 'Rediseño Web E-commerce',
    status: 'Propuesta enviada',
    statusType: 'proposal',
    sender: 'Carlos M.',
    hasNewMessage: false,
    avatar: null,
    snippet: 'Gracias por tu propuesta. La estamos revisando.',
    time: 'Ayer',
    actionBanner: null,
  },
  {
    id: '3',
    project: 'Consultoría IT',
    status: 'Cerrado',
    hasNewMessage: false,
    statusType: 'closed',
    sender: 'Tech Solutions',
    avatar: null,
    snippet: 'Proyecto finalizado correctamente.',
    time: 'Lun.',
    actionBanner: null,
  },
  {
    id: '4',
    project: 'Diseño de Marca',
    status: 'En revisión',
    hasNewMessage: false,
    statusType: 'review',
    sender: 'Maria L.',
    avatar: null,
    snippet: '¿Podrías enviar los archivos finales?',
    time: 'Hace 3d',
    actionBanner: 'Acción pendiente: Revisar entrega',
  },
];

export default function MessageInboxScreen({ navigation }) {
  const [search, setSearch] = useState('');
  const [filterVisible, setFilterVisible] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('all');

  const getStatusStyle = (type) => {
    switch (type) {
      case 'active': return { bg: colors.primary, text: colors.white };
      case 'proposal': return { bg: '#EDE9FE', text: colors.purple };
      case 'closed': return { bg: colors.greyLight, text: colors.textLight };
      case 'review': return { bg: '#FEF3C7', text: colors.orange };
      default: return { bg: colors.greyLight, text: colors.textLight };
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Bandeja de Mensajes</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity
            onPress={() => navigation.navigate('MessageSecurity')}
            style={styles.infoBtn}
          >
            <Ionicons name="shield-checkmark-outline" size={22} color={colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.filterBtn}
            onPress={() => setFilterVisible(true)}
          >
            <Ionicons name="options-outline" size={24} color={colors.textDark} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.searchRow}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color={colors.textMuted} />
          <TextInput
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
            placeholder="Buscar por proyecto o usuario..."
            placeholderTextColor={colors.textMuted}
          />
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {THREADS.map((t) => {
          const statusStyle = getStatusStyle(t.statusType);
          return (
            <TouchableOpacity
              key={t.id}
              style={styles.threadCard}
              activeOpacity={0.7}
              onPress={() => {
                if (t.actionBanner?.includes('Confirmar hito')) {
                  navigation.navigate('ProjectSummary');
                }
              }}
            >
              {t.actionBanner && (
                <View style={styles.actionBanner}>
                  <Ionicons name="alert-circle" size={18} color={colors.orange} />
                  <Text style={styles.actionBannerText}>{t.actionBanner}</Text>
                </View>
              )}
              <View style={styles.threadTop}>
                <View style={styles.threadLeft}>
                  <View style={styles.avatar} />
                  <View style={styles.threadInfo}>
                    <View style={styles.projectRow}>
                      <Text style={styles.projectTitle}>{t.project}</Text>
                      <View style={[styles.statusTag, { backgroundColor: statusStyle.bg }]}>
                        <Text style={[styles.statusText, { color: statusStyle.text }]}>
                          {t.status}
                        </Text>
                      </View>
                    </View>
                    <Text style={styles.senderName}>{t.sender}</Text>
                    <Text style={styles.snippet} numberOfLines={1}>{t.snippet}</Text>
                  </View>
                </View>
                <View style={styles.timeRow}>
                  {t.hasNewMessage && (
                    <View style={styles.newMessageRow}>
                      <View style={styles.newDot} />
                      <Text style={styles.newMessageText}>Nuevo mensaje</Text>
                    </View>
                  )}
                  <Text style={styles.time}>{t.time}</Text>
                </View>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <Modal
        visible={filterVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setFilterVisible(false)}
      >
        <View style={styles.filterModalContainer}>
          <TouchableOpacity
            style={styles.filterOverlay}
            activeOpacity={1}
            onPress={() => setFilterVisible(false)}
          />
          <View style={styles.filterSheet}>
          <View style={styles.dragHandle} />
          <View style={styles.filterHeader}>
            <Text style={styles.filterTitle}>Filtrar mensajes</Text>
            <TouchableOpacity onPress={() => setSelectedFilter('all')}>
              <Text style={styles.resetText}>Restablecer</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.filterContent}>
            {FILTER_OPTIONS.map((opt) => (
              <TouchableOpacity
                key={opt.key}
                style={[
                  styles.filterOption,
                  selectedFilter === opt.key && styles.filterOptionSelected,
                ]}
                onPress={() => setSelectedFilter(opt.key)}
                activeOpacity={0.7}
              >
                <View style={[styles.filterIconWrap, { backgroundColor: opt.iconColor + '20' }]}>
                  <Ionicons name={opt.icon} size={24} color={opt.iconColor} />
                </View>
                <Text
                  style={[
                    styles.filterLabel,
                    selectedFilter === opt.key && styles.filterLabelSelected,
                  ]}
                >
                  {opt.label}
                </Text>
                <Text style={styles.filterCount}>({opt.count})</Text>
                <View style={[
                  styles.radioOuter,
                  selectedFilter === opt.key && styles.radioOuterSelected,
                ]}>
                  {selectedFilter === opt.key && <View style={styles.radioInner} />}
                </View>
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity
            style={styles.applyBtn}
            onPress={() => setFilterVisible(false)}
          >
            <Text style={styles.applyBtnText}>Aplicar filtros</Text>
          </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <TouchableOpacity
        style={styles.fab}
        onPress={() => {}}
      >
        <Ionicons name="pencil" size={24} color={colors.white} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: rspacing.screen,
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
  headerIcons: { flexDirection: 'row', alignItems: 'center', gap: rspacing.md },
  infoBtn: { padding: 4 },
  searchRow: {
    paddingHorizontal: rspacing.screen,
    paddingVertical: rspacing.md,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: rspacing.md,
    alignSelf: 'stretch',
    backgroundColor: colors.white,
    borderRadius: scale(12),
    paddingHorizontal: rspacing.md,
    paddingVertical: rspacing.md,
    borderWidth: 1,
    borderColor: colors.greyBorder,
  },
  searchInput: {
    flex: 1,
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.lg,
    color: colors.textDark,
  },
  filterBtn: {
    padding: 4,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: rspacing.screen, paddingBottom: scale(100) },
  threadCard: {
    backgroundColor: colors.white,
    borderRadius: scale(16),
    padding: rspacing.md,
    marginBottom: rspacing.md,
    borderWidth: 1,
    borderColor: colors.greyBorder,
  },
  actionBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: rspacing.sm,
    backgroundColor: '#FEF3C7',
    paddingVertical: scale(10),
    paddingHorizontal: rspacing.md,
    borderRadius: scale(8),
    marginBottom: rspacing.md,
  },
  actionBannerText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.orange,
    flex: 1,
  },
  threadTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  threadLeft: { flexDirection: 'row', flex: 1 },
  avatar: {
    width: scale(44),
    height: scale(44),
    borderRadius: scale(22),
    backgroundColor: colors.greyLight,
    marginRight: rspacing.md,
  },
  threadInfo: { flex: 1 },
  projectRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: rspacing.sm,
    marginBottom: 4,
  },
  projectTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.md,
    color: colors.textDark,
  },
  statusTag: {
    paddingHorizontal: rspacing.sm,
    paddingVertical: 2,
    borderRadius: scale(8),
  },
  statusText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.xs,
  },
  senderName: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.textLight,
    marginBottom: 2,
  },
  snippet: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.md,
    color: colors.textMuted,
  },
  timeRow: {
    alignItems: 'flex-end',
  },
  newMessageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 2,
  },
  newDot: {
    width: scale(6),
    height: scale(6),
    borderRadius: scale(3),
    backgroundColor: colors.primary,
  },
  newMessageText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.sm,
    color: colors.primary,
  },
  time: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textMuted,
  },
  filterModalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  filterOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  filterSheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: scale(24),
    borderTopRightRadius: scale(24),
    paddingBottom: scale(34),
    paddingHorizontal: rspacing.screen,
  },
  dragHandle: {
    width: scale(40),
    height: scale(4),
    borderRadius: scale(2),
    backgroundColor: colors.greyLight,
    alignSelf: 'center',
    marginTop: 12,
    marginBottom: 8,
  },
  filterHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: rspacing.lg,
  },
  filterTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.xl,
    color: colors.textDark,
  },
  resetText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.primary,
  },
  filterContent: {
    marginBottom: rspacing.lg,
  },
  filterOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 4,
  },
  filterOptionSelected: {
    backgroundColor: colors.greyBorder,
    marginHorizontal: -4,
    paddingHorizontal: rspacing.sm,
    borderRadius: scale(12),
  },
  filterIconWrap: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(8),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: rspacing.md,
  },
  filterLabel: {
    flex: 1,
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.lg,
    color: colors.textDark,
  },
  filterLabelSelected: {
    color: colors.textDark,
  },
  filterCount: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.md,
    color: colors.textMuted,
    marginRight: rspacing.md,
  },
  radioOuter: {
    width: scale(22),
    height: scale(22),
    borderRadius: scale(11),
    borderWidth: 2,
    borderColor: colors.greyLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterSelected: {
    borderColor: colors.primary,
  },
  radioInner: {
    width: scale(12),
    height: scale(12),
    borderRadius: scale(6),
    backgroundColor: colors.primary,
  },
  applyBtn: {
    backgroundColor: colors.primary,
    borderRadius: scale(12),
    paddingVertical: rspacing.md,
    alignItems: 'center',
  },
  applyBtnText: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.lg,
    color: colors.white,
  },
  fab: {
    position: 'absolute',
    bottom: scale(100),
    right: rspacing.screen,
    width: scale(56),
    height: scale(56),
    borderRadius: scale(28),
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
});
