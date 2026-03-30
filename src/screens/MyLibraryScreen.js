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

const TABS = ['Todo', 'Contratos', 'Facturas', 'Legal', 'Plantillas'];

const DOCUMENTS = [
  { id: '1', title: 'Contrato de Servicios...', date: '12 Oct 2023', size: '2.4 MB', type: 'pdf' },
  { id: '2', title: 'Acuerdo de...', date: '10 Oct 2023', size: '1.1 MB', type: 'pdf' },
  { id: '3', title: 'Factura Plantilla', date: '08 Oct 2023', size: '0.5 MB', type: 'pdf' },
  { id: '4', title: 'Guía de Impuestos...', date: '05 Oct 2023', size: '3.2 MB', type: 'pdf' },
  { id: '5', title: 'Carta de Oferta Laboral', date: '01 Oct 2023', size: '0.8 MB', type: 'doc' },
];

export default function MyLibraryScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('Todo');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        {navigation.canGoBack() ? (
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={24} color={colors.textDark} />
          </TouchableOpacity>
        ) : (
          <View style={styles.headerSpacer} />
        )}
        <Text style={styles.headerTitle}>Mi Biblioteca</Text>
        <TouchableOpacity style={styles.filterBtn}>
          <Ionicons name="options-outline" size={24} color={colors.textDark} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchBar}>
        <Ionicons name="search" size={20} color={colors.textMuted} />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar documento..."
          placeholderTextColor={colors.textMuted}
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabsScroll}
        contentContainerStyle={styles.tabsContent}
      >
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {DOCUMENTS.map((doc) => (
          <View key={doc.id} style={styles.docRow}>
            <View style={styles.docIcon}>
              <Ionicons
                name={doc.type === 'pdf' ? 'document-text' : 'document'}
                size={28}
                color={colors.primary}
              />
            </View>
            <View style={styles.docInfo}>
              <Text style={styles.docTitle}>{doc.title}</Text>
              <Text style={styles.docMeta}>{doc.date} - {doc.size}</Text>
            </View>
            <TouchableOpacity style={styles.shareBtn}>
              <Ionicons name="share-outline" size={22} color={colors.textDark} />
            </TouchableOpacity>
          </View>
        ))}

        <TouchableOpacity
          style={styles.storageCard}
          onPress={() => navigation.navigate('Storage')}
        >
          <Ionicons name="cloud" size={24} color={colors.primary} />
          <View style={styles.storageInfo}>
            <Text style={styles.storageTitle}>Almacenamiento</Text>
            <Text style={styles.storageSub}>500 MB usados de 2 GB</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
        </TouchableOpacity>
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
    paddingVertical: rspacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.greyBorder,
  },
  headerTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.xl,
    color: colors.textDark,
    marginLeft: rspacing.md,
    flex: 1,
  },
  headerSpacer: { width: 32 },
  filterBtn: { padding: 4 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: rspacing.md,
    marginHorizontal: rspacing.screen,
    marginTop: rspacing.md,
    marginBottom: rspacing.md,
    paddingHorizontal: rspacing.md,
    paddingVertical: rspacing.sm,
    backgroundColor: colors.white,
    borderRadius: scale(12),
    borderWidth: 1,
    borderColor: colors.greyBorder,
  },
  searchInput: {
    flex: 1,
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.lg,
    color: colors.textDark,
  },
  tabsScroll: { marginTop: rspacing.xs, marginBottom: rspacing.xs, flexGrow: 0 },
  tabsContent: {
    paddingHorizontal: rspacing.screen,
    paddingVertical: 0,
    paddingTop: 0,
    paddingBottom: 0,
    gap: rspacing.xs,
    paddingRight: rspacing.xl,
    alignItems: 'center',
  },
  tab: {
    paddingHorizontal: scale(6),
    paddingVertical: scale(4),
    borderRadius: scale(12),
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.greyBorder,
  },
  tabActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    paddingVertical: scale(10),
  },
  tabText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.xs,
    color: colors.textLight,
  },
  tabTextActive: { color: colors.white },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: rspacing.screen, paddingBottom: scale(100) },
  docRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: rspacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.greyBorder,
    gap: rspacing.md,
  },
  docIcon: {
    width: scale(48),
    height: scale(48),
    borderRadius: scale(12),
    backgroundColor: colors.primaryLightBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  docInfo: { flex: 1 },
  docTitle: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.textDark,
    marginBottom: 2,
  },
  docMeta: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textMuted,
  },
  shareBtn: { padding: 4 },
  storageCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: rspacing.xl,
    padding: rspacing.lg,
    backgroundColor: colors.white,
    borderRadius: scale(16),
    borderWidth: 1,
    borderColor: colors.greyBorder,
    gap: rspacing.md,
  },
  storageInfo: { flex: 1 },
  storageTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.md,
    color: colors.textDark,
  },
  storageSub: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textLight,
  },
});
