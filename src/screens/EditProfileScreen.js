import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ActionButton from '../components/ActionButton';
import { colors, rspacing, rfonts, scale } from '../constants/theme';

const MAX_OFFER_CHARS = 500;
const COVERAGE_OPTIONS = ['Remoto', 'Presencial', 'Híbrido'];
const CURRENCY_OPTIONS = ['CLP', 'UF'];

export default function EditProfileScreen({ navigation }) {
  const [commercialOffer, setCommercialOffer] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('https://linkedin.com/in/usuario');
  const [websiteUrl, setWebsiteUrl] = useState('https://miweb.com');
  const [currency, setCurrency] = useState('CLP');
  const [baseRate, setBaseRate] = useState('25000');
  const [coverage, setCoverage] = useState('Presencial');
  const [location, setLocation] = useState('Santiago, Chile');

  const handleSave = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Editar Perfil</Text>
        <TouchableOpacity onPress={handleSave}>
          <Text style={styles.saveHeaderText}>Guardar</Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.profileSection}>
            <View style={styles.avatar} />
            <Text style={styles.userName}>Juan Pérez</Text>
            <Text style={styles.userRole}>Desarrollador Senior</Text>
            <Text style={styles.userLocation}>{location}</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionHeader}>Oferta Comercial</Text>
            <TextInput
              style={styles.offerInput}
              value={commercialOffer}
              onChangeText={setCommercialOffer}
              placeholder="Describe tus servicios principales, tu experiencia y por qué los clientes deberían elegirte para su próximo proyecto..."
              placeholderTextColor={colors.textMuted}
              multiline
              numberOfLines={5}
              maxLength={MAX_OFFER_CHARS}
            />
            <Text style={styles.charCount}>{commercialOffer.length}/{MAX_OFFER_CHARS}</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionHeader}>Enlaces Profesionales</Text>
            <TextInput
              style={styles.input}
              value={linkedinUrl}
              onChangeText={setLinkedinUrl}
              placeholder="Linkedin (URL)"
              placeholderTextColor={colors.textMuted}
              keyboardType="url"
            />
            <TextInput
              style={[styles.input, styles.inputLast]}
              value={websiteUrl}
              onChangeText={setWebsiteUrl}
              placeholder="Sitio web profesional o corporativo (URL)"
              placeholderTextColor={colors.textMuted}
              keyboardType="url"
            />
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionHeader}>Tarifas Base</Text>
            <View style={styles.currencyRow}>
              {CURRENCY_OPTIONS.map((opt) => (
                <TouchableOpacity
                  key={opt}
                  style={[styles.currencyBtn, currency === opt && styles.currencyBtnSelected]}
                  onPress={() => setCurrency(opt)}
                >
                  <Text style={[styles.currencyText, currency === opt && styles.currencyTextSelected]}>
                    {opt}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.rateLabel}>Tarifa base estimada (desde)</Text>
            <TextInput
              style={styles.rateInput}
              value={baseRate}
              onChangeText={setBaseRate}
              placeholder="0"
              placeholderTextColor={colors.textMuted}
              keyboardType="numeric"
            />
            <Text style={styles.rateHint}>
              Este valor es referencial y se ajustará según el proyecto.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionHeader}>Zona de Cobertura</Text>
            <View style={styles.coverageRow}>
              {COVERAGE_OPTIONS.map((opt) => (
                <TouchableOpacity
                  key={opt}
                  style={[styles.coverageBtn, coverage === opt && styles.coverageBtnSelected]}
                  onPress={() => setCoverage(opt)}
                >
                  <Text style={[styles.coverageText, coverage === opt && styles.coverageTextSelected]}>
                    {opt}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.locationLabel}>Ubicación principal</Text>
            <Text style={styles.locationValue}>{location}</Text>
            <TouchableOpacity style={styles.mapBtn}>
              <Ionicons name="location" size={20} color={colors.primary} />
              <Text style={styles.mapBtnText}>Ajustar en mapa</Text>
            </TouchableOpacity>
          </View>

          <ActionButton
            title="Actualizar Perfil →"
            onPress={handleSave}
            style={styles.saveButton}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: rspacing.screen,
    paddingVertical: rspacing.md,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.greyBorder,
  },
  headerTitle: {
    flex: 1,
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.xl,
    color: colors.textDark,
    marginLeft: rspacing.md,
  },
  saveHeaderText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.primary,
  },
  keyboardView: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: rspacing.screen,
    paddingTop: rspacing.lg,
    paddingBottom: scale(100),
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: rspacing.xl,
    marginBottom: rspacing.lg,
    backgroundColor: colors.white,
    borderRadius: scale(16),
  },
  avatar: {
    width: scale(80),
    height: scale(80),
    borderRadius: scale(40),
    backgroundColor: colors.greyLight,
    marginBottom: rspacing.md,
  },
  userName: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.xxl,
    color: colors.textDark,
    marginBottom: 4,
  },
  userRole: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.md,
    color: colors.textLight,
    marginBottom: 4,
  },
  userLocation: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textMuted,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: scale(16),
    padding: rspacing.lg,
    marginBottom: rspacing.lg,
  },
  sectionHeader: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.sm,
    color: colors.textMuted,
    marginBottom: rspacing.md,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  offerInput: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.lg,
    color: colors.textDark,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.greyBorder,
    borderRadius: scale(12),
    padding: rspacing.md,
    minHeight: scale(120),
    textAlignVertical: 'top',
  },
  charCount: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textMuted,
    marginTop: rspacing.sm,
  },
  input: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.lg,
    color: colors.textDark,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.greyBorder,
    borderRadius: scale(12),
    padding: rspacing.md,
    marginBottom: rspacing.md,
  },
  inputLast: { marginBottom: 0 },
  currencyRow: {
    flexDirection: 'row',
    gap: rspacing.sm,
    marginBottom: rspacing.md,
  },
  currencyBtn: {
    paddingHorizontal: rspacing.lg,
    paddingVertical: rspacing.sm,
    borderRadius: scale(8),
    borderWidth: 1,
    borderColor: colors.greyBorder,
  },
  currencyBtnSelected: {
    backgroundColor: colors.primaryLightBg,
    borderColor: colors.primary,
  },
  currencyText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.textDark,
  },
  currencyTextSelected: { color: colors.primary },
  rateLabel: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textLight,
    marginBottom: rspacing.sm,
  },
  rateInput: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.hero,
    color: colors.textDark,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.greyBorder,
    borderRadius: scale(12),
    padding: rspacing.md,
    marginBottom: rspacing.sm,
  },
  rateHint: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.xs,
    color: colors.textMuted,
  },
  coverageRow: {
    flexDirection: 'row',
    gap: rspacing.sm,
    marginBottom: rspacing.md,
  },
  coverageBtn: {
    flex: 1,
    paddingVertical: rspacing.sm,
    borderRadius: scale(8),
    borderWidth: 1,
    borderColor: colors.greyBorder,
    alignItems: 'center',
  },
  coverageBtnSelected: {
    backgroundColor: colors.primaryLightBg,
    borderColor: colors.primary,
  },
  coverageText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.sm,
    color: colors.textDark,
  },
  coverageTextSelected: { color: colors.primary },
  locationLabel: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textLight,
    marginBottom: 4,
  },
  locationValue: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.textDark,
    marginBottom: rspacing.md,
  },
  mapBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: rspacing.sm,
    paddingVertical: rspacing.sm,
  },
  mapBtnText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.primary,
  },
  saveButton: { width: '100%', marginTop: rspacing.sm },
});
