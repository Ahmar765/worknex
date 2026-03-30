import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ActionButton from '../components/ActionButton';
import { colors, rspacing } from '../constants/theme';

const IDENTITY_OPTIONS = [
  {
    id: 'natural',
    icon: 'person',
    iconColor: colors.primary,
    title: 'Persona Natural',
    description:
      'Operas como individuo, ya sea solicitando u ofreciendo soluciones profesionales.',
  },
  {
    id: 'company',
    icon: 'business',
    iconColor: colors.textMuted,
    title: 'Empresa',
    description:
      'Operas en nombre de una empresa, firma o proveedor de servicios que ofrece servicios, productos o soluciones.',
  },
];

export default function RegistrationIdentityScreen({ navigation, route }) {
  const [selectedId, setSelectedId] = useState('natural');
  const role = route?.params?.role || 'request';

  const handleContinue = () => {
    if (selectedId === 'natural') {
      navigation.replace('NaturalPersonVerification', { role, selectedId });
    } else {
      navigation.replace('CompanyVerification', { role, selectedId });
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Registro</Text>
        <View style={styles.progressDots}>
          {[1, 2, 3].map((i) => (
            <View
              key={i}
              style={[styles.progressDot, i === 1 && styles.progressDotActive]}
            />
          ))}
        </View>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Tipo de Identidad</Text>
        <Text style={styles.subtitle}>
          Selecciona cómo deseas registrarte en WORKNEX.
        </Text>

        {IDENTITY_OPTIONS.map((option) => {
          const isSelected = selectedId === option.id;
          return (
            <TouchableOpacity
              key={option.id}
              style={[
                styles.card,
                isSelected && styles.cardSelected,
              ]}
              onPress={() => setSelectedId(option.id)}
              activeOpacity={0.8}
            >
              <View style={styles.cardContent}>
                <View
                  style={[
                    styles.iconWrapper,
                    { backgroundColor: isSelected ? `${colors.primary}20` : `${colors.textMuted}20` },
                  ]}
                >
                  <Ionicons
                    name={option.icon}
                    size={32}
                    color={isSelected ? colors.primary : colors.textMuted}
                  />
                </View>
                <View style={styles.cardText}>
                  <Text style={styles.cardTitle}>{option.title}</Text>
                  <Text style={styles.cardDescription}>{option.description}</Text>
                </View>
                {isSelected ? (
                  <View style={styles.checkCircle}>
                    <Ionicons name="checkmark" size={16} color={colors.white} />
                  </View>
                ) : (
                  <View style={styles.radioOuter}>
                    <View style={styles.radioInner} />
                  </View>
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View style={styles.footer}>
        <ActionButton
          title="Continuar →"
          onPress={handleContinue}
          style={styles.button}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: rspacing.screen,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.greyBorder,
  },
  headerTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 18,
    color: colors.textDark,
    marginTop: 8,
  },
  progressDots: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.greyLight,
  },
  progressDotActive: {
    width: 24,
    backgroundColor: colors.primary,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: rspacing.screen,
    paddingTop: 32,
    paddingBottom: 24,
  },
  title: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 24,
    color: colors.textDark,
    marginBottom: 12,
  },
  subtitle: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 16,
    color: colors.textLight,
    marginBottom: 32,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: colors.greyBorder,
  },
  cardSelected: {
    borderColor: colors.primary,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconWrapper: {
    width: 56,
    height: 56,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  cardText: {
    flex: 1,
  },
  cardTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 18,
    color: colors.textDark,
    marginBottom: 8,
  },
  cardDescription: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 14,
    color: colors.textLight,
    lineHeight: 20,
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.greyLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: 'transparent',
  },
  footer: {
    padding: 24,
    paddingBottom: 32,
  },
  button: {
    width: '100%',
  },
});
