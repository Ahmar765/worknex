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

const BASIC_INFO = [
  { icon: 'create-outline', label: 'Editar Perfil', navigate: 'EditProfile' },
  { icon: 'shield-checkmark', label: 'Estado de Verificación', verified: true },
];

const CONFIG = [
  { icon: 'notifications-outline', label: 'Notificaciones' },
  { icon: 'lock-closed-outline', label: 'Seguridad' },
];

const TRANSACTIONS = [
  { icon: 'card-outline', label: 'Pagos y actividad', subtitle: 'Historial y métodos de pago', badge: 'Próximamente', noChevron: true },
  { icon: 'help-circle-outline', label: 'Ayuda y Soporte' },
  { icon: 'log-out-outline', label: 'Cerrar Sesión', isLogout: true, noChevron: true },
];

export default function MyAccountScreen({ navigation }) {
  const handleLogout = () => {
    navigation.getParent()?.getParent()?.reset({
      index: 0,
      routes: [{ name: 'RoleSelection' }],
    });
  };

  const renderMenuItem = (item, isLast) => {
    if (item.isLogout) {
      return (
        <TouchableOpacity key={item.label} style={[styles.menuItem, isLast && styles.menuItemLast]} onPress={handleLogout}>
          <View style={styles.menuItemLeft}>
            <Ionicons name={item.icon} size={22} color={colors.red} />
            <Text style={[styles.menuItemLabel, styles.logoutText]}>{item.label}</Text>
          </View>
        </TouchableOpacity>
      );
    }
    return (
      <TouchableOpacity
        key={item.label}
        style={[styles.menuItem, isLast && styles.menuItemLast]}
        onPress={() => item.navigate && navigation.getParent()?.navigate(item.navigate)}
      >
        <View style={styles.menuItemLeft}>
          <Ionicons
            name={item.icon}
            size={22}
            color={item.badge ? colors.textMuted : colors.primary}
          />
          <View style={styles.menuItemText}>
            <Text style={styles.menuItemLabel}>{item.label}</Text>
            {item.subtitle && (
              <Text style={styles.menuItemSubtitle}>{item.subtitle}</Text>
            )}
          </View>
        </View>
        {item.verified ? (
          <View style={styles.verifiedRight}>
            <View style={styles.greenDot} />
            <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
          </View>
        ) : item.badge ? (
          <Text style={styles.menuBadge}>{item.badge}</Text>
        ) : !item.noChevron ? (
          <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
        ) : null}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.getParent()?.navigate('Home')}>
          <Ionicons name="chevron-back" size={24} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Mi Cuenta</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.avatarWrapper}>
            <View style={styles.avatar} />
            <TouchableOpacity style={styles.cameraButton}>
              <Ionicons name="camera" size={16} color={colors.white} />
            </TouchableOpacity>
          </View>
          <Text style={styles.userName}>Carlos Rodríguez</Text>
          <View style={styles.roleTag}>
            <Ionicons name="checkmark-circle" size={14} color={colors.white} />
            <Text style={styles.roleTagText}>Persona Natural - Proveedor</Text>
          </View>
        </View>

        {/* Información Básica */}
        <View style={styles.card}>
          <Text style={styles.sectionHeader}>Información Básica</Text>
          {BASIC_INFO.map((item, i) => renderMenuItem(item, i === BASIC_INFO.length - 1))}
        </View>

        {/* Configuración */}
        <View style={styles.card}>
          <Text style={styles.sectionHeader}>Configuración</Text>
          {CONFIG.map((item, i) => renderMenuItem(item, i === CONFIG.length - 1))}
        </View>

        {/* Transacciones */}
        <View style={styles.card}>
          <Text style={styles.sectionHeader}>Transacciones</Text>
          {TRANSACTIONS.map((item, i) => renderMenuItem(item, i === TRANSACTIONS.length - 1))}
        </View>

        <Text style={styles.version}>Versión 1.0.2 (Beta)</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: rspacing.screen,
    paddingVertical: 16,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.greyBorder,
  },
  headerTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.xl,
    color: colors.textDark,
    marginLeft: 16,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: rspacing.screen, paddingTop: rspacing.lg, paddingBottom: scale(100) },
  profileSection: {
    alignItems: 'center',
    paddingVertical: 32,
    marginBottom: rspacing.lg,
    backgroundColor: colors.white,
    borderRadius: scale(16),
  },
  avatarWrapper: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.greyLight,
  },
  cameraButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.white,
  },
  userName: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 20,
    color: colors.textDark,
    marginBottom: 8,
  },
  roleTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  roleTagText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.white,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: scale(16),
    padding: rspacing.lg,
    marginBottom: 16,
  },
  sectionHeader: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.sm,
    color: colors.textMuted,
    marginBottom: 16,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.greyBorder,
  },
  menuItemLast: {
    borderBottomWidth: 0,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    flex: 1,
  },
  menuItemText: {},
  menuItemLabel: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.lg,
    color: colors.textDark,
  },
  menuItemSubtitle: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textLight,
    marginTop: 2,
  },
  menuBadge: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textMuted,
    backgroundColor: colors.greyLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: scale(12),
  },
  verifiedRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  greenDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.green,
  },
  logoutText: {
    color: colors.red,
  },
  version: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 32,
  },
});
