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
import ActionButton from '../components/ActionButton';
import { colors, rspacing } from '../constants/theme';

const STEPS = [
  {
    id: 'representative',
    title: 'Representante Legal',
    status: 'completed',
    subtitle: 'ID + Selfie Completado',
    icon: 'person-outline',
  },
  {
    id: 'rut',
    title: 'RUT de la Empresa',
    status: 'pending',
    icon: 'business-outline',
  },
  {
    id: 'deed',
    title: 'Escritura de Constitución',
    status: 'pending',
    icon: 'document-text-outline',
  },
];

export default function CompanyVerificationScreen({ navigation }) {
  const handleSubmit = () => {
    navigation.replace('ValidationInProgress', { mode: 'client' });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Verificación de Empresa</Text>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Datos de la Empresa</Text>
        <Text style={styles.subtitle}>
          Operar como empresa en WORKNEX requiere validación de documentación
          legal.
        </Text>

        <View style={styles.progressBar}>
          <View style={styles.progressFill} />
          <Text style={styles.progressText}>Tu progreso 1/3 completado</Text>
        </View>

        {STEPS.map((step) => (
          <TouchableOpacity
            key={step.id}
            style={styles.stepCard}
            activeOpacity={0.8}
          >
            <View style={styles.stepLeft}>
              <View
                style={[
                  styles.stepIcon,
                  step.status === 'completed'
                    ? styles.stepIconCompleted
                    : styles.stepIconPending,
                ]}
              >
                {step.status === 'completed' ? (
                  <Ionicons name="checkmark" size={24} color={colors.white} />
                ) : (
                  <Ionicons
                    name={step.icon}
                    size={24}
                    color={colors.textMuted}
                  />
                )}
              </View>
              <View style={styles.stepText}>
                <Text style={styles.stepTitle}>{step.title}</Text>
                {step.subtitle && (
                  <Text style={styles.stepSubtitle}>{step.subtitle}</Text>
                )}
                <Text
                  style={[
                    styles.stepStatus,
                    step.status === 'completed'
                      ? styles.stepStatusCompleted
                      : styles.stepStatusPending,
                  ]}
                >
                  {step.status === 'completed'
                    ? 'ID + Selfie Completado'
                    : 'PENDIENTE'}
                </Text>
              </View>
            </View>
            {step.status === 'pending' && (
              <Ionicons
                name="chevron-forward"
                size={20}
                color={colors.textMuted}
              />
            )}
          </TouchableOpacity>
        ))}

        <ActionButton
          title="Enviar Solicitud ➢"
          onPress={handleSubmit}
          style={styles.submitButton}
        />

        <Text style={styles.securityNote}>
          Tus datos están encriptados y seguros
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: rspacing.screen,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.greyBorder,
  },
  headerTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 18,
    color: colors.textDark,
    marginLeft: 16,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: rspacing.screen,
    paddingTop: 24,
    paddingBottom: 40,
  },
  title: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 22,
    color: colors.textDark,
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 16,
    color: colors.textLight,
    lineHeight: 24,
    marginBottom: 24,
  },
  progressBar: {
    height: 6,
    backgroundColor: colors.greyBorder,
    borderRadius: 3,
    marginBottom: 8,
    overflow: 'hidden',
  },
  progressFill: {
    width: '33%',
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 3,
  },
  progressText: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 14,
    color: colors.textMuted,
    marginBottom: 24,
  },
  stepCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.greyBorder,
  },
  stepLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  stepIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  stepIconCompleted: {
    backgroundColor: colors.green,
  },
  stepIconPending: {
    backgroundColor: colors.greyLight,
  },
  stepText: {
    flex: 1,
  },
  stepTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 16,
    color: colors.textDark,
    marginBottom: 2,
  },
  stepSubtitle: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 12,
    color: colors.textLight,
    marginBottom: 2,
  },
  stepStatus: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: 12,
  },
  stepStatusCompleted: {
    color: colors.green,
  },
  stepStatusPending: {
    color: colors.textMuted,
  },
  submitButton: {
    width: '100%',
    marginTop: 24,
    marginBottom: 16,
  },
  securityNote: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 12,
    color: colors.textMuted,
    textAlign: 'center',
  },
});
