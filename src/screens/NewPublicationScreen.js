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
import ActionButton from '../components/ActionButton';
import { colors, rspacing, scale } from '../constants/theme';

const MODALITIES = ['Remoto', 'Presencial', 'Híbrido'];
const BUDGET_OPTIONS = ['less', 'range', 'more', 'none'];

export default function NewPublicationScreen({ navigation, route }) {
  const [modality, setModality] = useState('Presencial');
  const [address, setAddress] = useState('Av. Apoquindo 4500, Las Condes');
  const [addressDetail, setAddressDetail] = useState('Las Condes, Región Metropolitana');
  const [budgetOption, setBudgetOption] = useState('range');
  const [budgetMin, setBudgetMin] = useState('13');
  const [budgetMax, setBudgetMax] = useState('13');
  const [noReference, setNoReference] = useState(false);

  const specialty = route?.params?.specialty || 'Servicio';

  const handleContinue = () => {
    navigation.navigate('ScopeAndDeadlines', {
      specialty,
      modality,
      address,
      addressDetail,
      budgetOption,
      budgetMin,
      budgetMax,
      noReference,
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Nueva Publicación</Text>
      </View>

      <View style={styles.progress}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '50%' }]} />
        </View>
        <Text style={styles.progressText}>Paso 2 de 4</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionTitle}>Ubicación</Text>
        <Text style={styles.sectionDesc}>
          Define la modalidad y zona del servicio.
        </Text>

        <View style={styles.modalityTabs}>
          {MODALITIES.map((m) => (
            <TouchableOpacity
              key={m}
              style={[styles.modalityTab, modality === m && styles.modalityTabActive]}
              onPress={() => setModality(m)}
            >
              <Text style={[styles.modalityTabText, modality === m && styles.modalityTabTextActive]}>
                {m}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Dirección de referencia del servicio</Text>
          <View style={styles.addressRow}>
            <TextInput
              style={styles.addressInput}
              value={address}
              onChangeText={setAddress}
              placeholder="Dirección"
            />
            <TouchableOpacity>
              <Ionicons name="create-outline" size={20} color={colors.primary} />
            </TouchableOpacity>
          </View>
          <Text style={styles.addressDetail}>{addressDetail}</Text>
        </View>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Referencia de Presupuesto</Text>
        <Text style={styles.sectionDesc}>
          Este valor es solo una referencia para que los profesionales preparen
          propuestas alineadas al alcance del proyecto. No es una oferta ni un
          precio final.
        </Text>

        <TouchableOpacity
          style={[styles.radioRow, budgetOption === 'less' && styles.radioRowActive]}
          onPress={() => setBudgetOption('less')}
        >
          <View style={[styles.radio, budgetOption === 'less' && styles.radioActive]} />
          <Text style={styles.radioLabel}>Menos de...</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.radioRow, budgetOption === 'range' && styles.radioRowActive]}
          onPress={() => setBudgetOption('range')}
        >
          <View style={[styles.radio, budgetOption === 'range' && styles.radioActive]} />
          <Text style={styles.radioLabel}>Entre un rango</Text>
          <View style={styles.rangeInputs}>
            <TextInput
              style={styles.rangeInput}
              value={budgetMin}
              onChangeText={setBudgetMin}
              placeholder="13"
            />
            <Text style={styles.rangeDash}>–</Text>
            <TextInput
              style={styles.rangeInput}
              value={budgetMax}
              onChangeText={setBudgetMax}
              placeholder="13"
            />
            <Text style={styles.rangeUnit}>UF</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.radioRow, budgetOption === 'more' && styles.radioRowActive]}
          onPress={() => setBudgetOption('more')}
        >
          <View style={[styles.radio, budgetOption === 'more' && styles.radioActive]} />
          <Text style={styles.radioLabel}>Más de...</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.radioRow, budgetOption === 'none' && styles.radioRowActive]}
          onPress={() => setBudgetOption('none')}
        >
          <View style={[styles.radio, budgetOption === 'none' && styles.radioActive]} />
          <Text style={styles.radioLabel}>Prefiero revisar propuestas sin referencia</Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.footer}>
        <ActionButton title="Continuar ->" onPress={handleContinue} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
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
  progress: {
    paddingHorizontal: rspacing.screen,
    paddingVertical: 16,
  },
  progressBar: {
    height: 6,
    backgroundColor: colors.greyBorder,
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 3,
  },
  progressText: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 14,
    color: colors.textMuted,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: rspacing.screen, paddingBottom: scale(100) },
  sectionTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 18,
    color: colors.textDark,
    marginBottom: 8,
  },
  sectionDesc: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 14,
    color: colors.textLight,
    lineHeight: 22,
    marginBottom: 20,
  },
  modalityTabs: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  modalityTab: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: colors.greyLight,
  },
  modalityTabActive: { backgroundColor: colors.primary },
  modalityTabText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: 14,
    color: colors.textDark,
  },
  modalityTabTextActive: { color: colors.white },
  inputGroup: { marginBottom: 24 },
  label: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: 14,
    color: colors.textDark,
    marginBottom: 8,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.greyBorder,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  addressInput: {
    flex: 1,
    fontFamily: 'Quicksand_500Medium',
    fontSize: 16,
    color: colors.textDark,
  },
  addressDetail: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 12,
    color: colors.textLight,
    marginTop: 8,
  },
  divider: {
    height: 1,
    backgroundColor: colors.greyBorder,
    marginVertical: 24,
  },
  radioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 12,
  },
  radioRowActive: {},
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.greyLight,
  },
  radioActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  radioLabel: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 16,
    color: colors.textDark,
    flex: 1,
  },
  rangeInputs: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rangeInput: {
    width: 60,
    fontFamily: 'Quicksand_500Medium',
    fontSize: 14,
    color: colors.textDark,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.greyBorder,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    textAlign: 'center',
  },
  rangeDash: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 14,
    color: colors.textMuted,
  },
  rangeUnit: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: 14,
    color: colors.textLight,
  },
  footer: {
    padding: 24,
    paddingBottom: 32,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.greyBorder,
  },
});
