import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, rspacing } from '../constants/theme';

const OPTIONS = [
  {
    id: 'request',
    icon: 'briefcase',
    iconColor: colors.primary,
    title: 'Quiero solicitar soluciones',
    description:
      'Pública una necesidad y accede a soluciones profesionales, financieras y empresariales verificadas.',
  },
  {
    id: 'offer',
    icon: 'people',
    iconColor: '#9B59B6',
    title: 'Quiero ofrecer soluciones',
    description:
      'Ofrece servicios, productos o soluciones especializadas y conéctate con clientes que buscan resolver necesidades reales.',
  },
];

export default function RoleSelectionScreen({ navigation }) {
  const handleSelectProfile = (optionId) => {
    navigation.navigate('RegistrationIdentity', { role: optionId });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.logo}>WORKNEX</Text>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>¿Qué quieres hacer en WORKNEX?</Text>
        <Text style={styles.subtitle}>
          Selecciona la experiencia que mejor se adapte a tus necesidades
          actuales.
        </Text>

        {OPTIONS.map((option) => (
          <TouchableOpacity
            key={option.id}
            style={styles.card}
            onPress={() => handleSelectProfile(option.id)}
            activeOpacity={0.8}
          >
            <View style={styles.cardContent}>
              <View style={[styles.iconWrapper, { backgroundColor: `${option.iconColor}20` }]}>
                <Ionicons
                  name={option.icon}
                  size={32}
                  color={option.iconColor}
                />
              </View>
              <View style={styles.cardText}>
                <Text style={styles.cardTitle}>{option.title}</Text>
                <Text style={styles.cardDescription}>{option.description}</Text>
                <TouchableOpacity
                  style={styles.selectLink}
                  onPress={() => handleSelectProfile(option.id)}
                >
                  <Text style={styles.selectLinkText}>Seleccionar perfil</Text>
                  <Ionicons name="chevron-forward" size={18} color={colors.primary} />
                </TouchableOpacity>
              </View>
              <View style={styles.radioOuter}>
                <View style={styles.radioInner} />
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Ya tienes una cuenta?{' '}
          <Text
            style={styles.loginLink}
            onPress={() => navigation.navigate('Login')}
          >
            Inicia sesión
          </Text>
        </Text>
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
  },
  logo: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 20,
    color: colors.primary,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: rspacing.screen,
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
    borderWidth: 1,
    borderColor: colors.greyBorder,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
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
    marginBottom: 12,
  },
  selectLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  selectLinkText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: 14,
    color: colors.primary,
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
    alignItems: 'center',
  },
  footerText: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 14,
    color: colors.textDark,
  },
  loginLink: {
    fontFamily: 'Quicksand_600SemiBold',
    color: colors.primary,
  },
});
