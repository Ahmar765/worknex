import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ActionButton from '../components/ActionButton';
import { colors, rspacing, rfonts, scale } from '../constants/theme';

const FILTER_OPTIONS = [
  { key: 'all', label: 'Todos', icon: 'documents-outline', count: 12 },
  { key: 'pending', label: 'Acción pendiente', icon: 'clipboard-outline', count: 3 },
  { key: 'active', label: 'Proyectos activos', icon: 'rocket-outline', count: 5 },
  { key: 'closed', label: 'Cerrados', icon: 'checkmark-done-outline', count: 4 },
];

export default function FilterMessagesScreen({ navigation }) {
  const [selected, setSelected] = useState('all');

  const handleApply = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Filtrar mensajes</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.resetText}>Restablecer</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {FILTER_OPTIONS.map((opt) => (
          <TouchableOpacity
            key={opt.key}
            style={[
              styles.filterOption,
              selected === opt.key && styles.filterOptionSelected,
            ]}
            onPress={() => setSelected(opt.key)}
            activeOpacity={0.7}
          >
            <View style={styles.filterIconWrap}>
              <Ionicons
                name={opt.icon}
                size={24}
                color={selected === opt.key ? colors.primary : colors.textLight}
              />
            </View>
            <Text
              style={[
                styles.filterLabel,
                selected === opt.key && styles.filterLabelSelected,
              ]}
            >
              {opt.label}
            </Text>
            <Text
              style={[
                styles.filterCount,
                selected === opt.key && styles.filterCountSelected,
              ]}
            >
              {opt.count}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.footer}>
        <ActionButton title="Aplicar filtros" onPress={handleApply} />
      </View>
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
    fontSize: 18,
    color: colors.textDark,
  },
  resetText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: 14,
    color: colors.primary,
  },
  content: {
    flex: 1,
    paddingHorizontal: rspacing.screen,
    paddingTop: 24,
  },
  filterOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.greyBorder,
  },
  filterOptionSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLightBg,
  },
  filterIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.greyLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  filterLabel: {
    flex: 1,
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: 16,
    color: colors.textDark,
  },
  filterLabelSelected: {
    color: colors.primary,
  },
  filterCount: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 16,
    color: colors.textMuted,
  },
  filterCountSelected: {
    color: colors.primary,
  },
  footer: {
    padding: 24,
    paddingBottom: 32,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.greyBorder,
  },
});
