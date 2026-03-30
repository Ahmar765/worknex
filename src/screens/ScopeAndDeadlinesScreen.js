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
import { colors, rspacing, rfonts, scale } from '../constants/theme';

const DELIVERY_OPTIONS = [
  { id: 'urgent', label: 'Urgente', desc: 'Menos de 1 semana' },
  { id: 'short', label: 'Corto plazo', desc: '1-4 semanas' },
  { id: 'medium', label: 'Mediano plazo', desc: '1-3 meses' },
  { id: 'define', label: 'A definir', desc: 'Acordar con el profesional' },
];

export default function ScopeAndDeadlinesScreen({ navigation, route }) {
  const [objective, setObjective] = useState('');
  const [deliverables, setDeliverables] = useState(['Diseño de interfaz en Figma']);
  const [deliverableInput, setDeliverableInput] = useState('');
  const [deliveryOption, setDeliveryOption] = useState('urgent');

  const addDeliverable = () => {
    const trimmed = deliverableInput.trim();
    if (trimmed) {
      setDeliverables([...deliverables, trimmed]);
      setDeliverableInput('');
    }
  };

  const removeDeliverable = (index) => {
    setDeliverables(deliverables.filter((_, i) => i !== index));
  };

  const handleReview = () => {
    navigation.navigate('RequestSummary', {
      ...route?.params,
      objective,
      deliverables,
      deliveryOption,
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Alcance y Plazos</Text>
        <TouchableOpacity>
          <Ionicons name="help-circle-outline" size={24} color={colors.textDark} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionTitle}>Objetivo del proyecto</Text>
        <Text style={styles.sectionDesc}>
          Describe brevemente qué buscas lograr con este proyecto. Sé específico
          sobre tus metas.
        </Text>
        <TextInput
          style={styles.textArea}
          value={objective}
          onChangeText={setObjective}
          placeholder="Escribe el objetivo del proyecto..."
          placeholderTextColor={colors.textMuted}
          multiline
          numberOfLines={4}
        />

        <Text style={styles.sectionTitle}>Entregables esperados</Text>
        {deliverables.map((item, i) => (
          <View key={i} style={styles.deliverableRow}>
            <Ionicons name="checkmark-circle" size={20} color={colors.green} />
            <Text style={styles.deliverableText}>{item}</Text>
            <TouchableOpacity onPress={() => removeDeliverable(i)}>
              <Ionicons name="close-circle" size={20} color={colors.textMuted} />
            </TouchableOpacity>
          </View>
        ))}
        <View style={styles.deliverableRow}>
          <TextInput
            style={styles.deliverableInput}
            value={deliverableInput}
            onChangeText={setDeliverableInput}
            placeholder="Escribe un entregable..."
            placeholderTextColor={colors.textMuted}
            onSubmitEditing={addDeliverable}
          />
          <TouchableOpacity onPress={addDeliverable}>
            <Ionicons name="close-circle" size={20} color={colors.textMuted} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.addButton} onPress={() => addDeliverable()}>
          <Ionicons name="add" size={20} color={colors.primary} />
          <Text style={styles.addButtonText}>Añadir entregable</Text>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Plazo estimado de entrega</Text>
        {DELIVERY_OPTIONS.map((opt) => (
          <TouchableOpacity
            key={opt.id}
            style={[styles.radioRow, deliveryOption === opt.id && styles.radioRowActive]}
            onPress={() => setDeliveryOption(opt.id)}
          >
            <View style={[styles.radio, deliveryOption === opt.id && styles.radioActive]} />
            <View style={styles.radioContent}>
              <Text style={styles.radioLabel}>{opt.label}</Text>
              <Text style={styles.radioDesc}>{opt.desc}</Text>
            </View>
          </TouchableOpacity>
        ))}

        <Text style={[styles.sectionTitle, styles.optionalLabel]}>
          Adjuntos <Text style={styles.optionalText}>(Opcional)</Text>
        </Text>
        <TouchableOpacity style={styles.uploadArea}>
          <Text style={styles.uploadText}>Haz clic para subir o arrastra</Text>
          <Text style={styles.uploadSubtext}>
            Diseños, imágenes o referencias (PDF, JPG, PNG)
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.footer}>
        <ActionButton title="Revisar Solicitud ->" onPress={handleReview} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.greyBorder,
  },
  headerTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 18,
    color: colors.textDark,
    marginLeft: 16,
    flex: 1,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 24, paddingBottom: scale(100) },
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
    marginBottom: 16,
  },
  textArea: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 16,
    color: colors.textDark,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.greyBorder,
    borderRadius: 12,
    padding: 16,
    minHeight: 100,
    textAlignVertical: 'top',
    marginBottom: 24,
  },
  deliverableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.greyBorder,
  },
  deliverableText: {
    flex: 1,
    fontFamily: 'Quicksand_500Medium',
    fontSize: 16,
    color: colors.textDark,
  },
  deliverableInput: {
    flex: 1,
    fontFamily: 'Quicksand_500Medium',
    fontSize: 16,
    color: colors.textDark,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 16,
    marginBottom: 24,
  },
  addButtonText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: 14,
    color: colors.primary,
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
  radioContent: { flex: 1 },
  radioLabel: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: 16,
    color: colors.textDark,
  },
  radioDesc: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 12,
    color: colors.textLight,
    marginTop: 2,
  },
  optionalLabel: { marginTop: 8 },
  optionalText: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 14,
    color: colors.textMuted,
  },
  uploadArea: {
    borderWidth: 2,
    borderColor: colors.greyBorder,
    borderStyle: 'dashed',
    borderRadius: 12,
    padding: 32,
    alignItems: 'center',
    marginTop: 24,
  },
  uploadText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: 14,
    color: colors.textDark,
    marginBottom: 4,
  },
  uploadSubtext: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 12,
    color: colors.textMuted,
  },
  footer: {
    padding: 24,
    paddingBottom: 32,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.greyBorder,
  },
});
