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

const MAX_CHARS = 2900;

export default function SendProposalScreen({ navigation, route }) {
  const [amount, setAmount] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [milestones, setMilestones] = useState([{ title: 'Diseño UI', amount: '' }]);
  const [attachments, setAttachments] = useState(['Portfolio_2023.pdf']);
  const projectName = route?.params?.projectName || 'Desarrollo de App E-commerce';

  const addMilestone = () => {
    setMilestones([...milestones, { title: '', amount: '' }]);
  };

  const removeAttachment = (index) => {
    setAttachments(attachments.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    navigation.replace('ProposalSent');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Enviar Propuesta</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.projectName}>{projectName}</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            ¿Cuál es el monto total de tu propuesta?
          </Text>
          <TextInput
            style={styles.amountInput}
            value={amount}
            onChangeText={setAmount}
            placeholder="0.00"
            placeholderTextColor={colors.textMuted}
            keyboardType="decimal-pad"
          />
          <Text style={styles.sectionNote}>
            Las comisiones del cliente se descuentan directamente con el cliente.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Carta de Presentación</Text>
          <TextInput
            style={styles.textArea}
            value={coverLetter}
            onChangeText={setCoverLetter}
            placeholder="Describe tu experiencia, tu enfoque y por qué tu propuesta se ajusta a esta solicitud."
            placeholderTextColor={colors.textMuted}
            multiline
            numberOfLines={6}
            maxLength={MAX_CHARS}
          />
          <Text style={styles.charCount}>{coverLetter.length}/{MAX_CHARS}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Hitos del Proyecto</Text>
          <Text style={styles.sectionNote}>
            Opcional. Puedes proponer etapas, fases o hitos para estructurar el
            desarrollo del servicio.
          </Text>
          <TouchableOpacity style={styles.addBtn} onPress={addMilestone}>
            <Text style={styles.addBtnText}>Agregar</Text>
          </TouchableOpacity>
          {milestones.map((m, i) => (
            <View key={i} style={styles.milestoneRow}>
              <TextInput
                style={styles.milestoneTitleInput}
                value={m.title}
                onChangeText={(t) => {
                  const next = [...milestones];
                  next[i].title = t;
                  setMilestones(next);
                }}
                placeholder="Nombre del hito"
                placeholderTextColor={colors.textMuted}
              />
              <TextInput
                style={styles.milestoneInput}
                value={m.amount}
                onChangeText={(t) => {
                  const next = [...milestones];
                  next[i].amount = t;
                  setMilestones(next);
                }}
                placeholder="Monto"
                placeholderTextColor={colors.textMuted}
                keyboardType="decimal-pad"
              />
            </View>
          ))}
          <TouchableOpacity style={styles.addAnother} onPress={addMilestone}>
            <Text style={styles.addAnotherText}>Añadir otro hito</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Adjuntos</Text>
          <TouchableOpacity style={styles.uploadArea}>
            <Ionicons name="document-attach-outline" size={32} color={colors.primary} />
            <Text style={styles.uploadText}>
              Adjuntar materiales de apoyo (portafolio, propuesta técnica, referencias).
            </Text>
          </TouchableOpacity>
          {attachments.map((file, i) => (
            <View key={i} style={styles.fileRow}>
              <Ionicons name="document" size={20} color={colors.textLight} />
              <Text style={styles.fileName}>{file}</Text>
              <TouchableOpacity onPress={() => removeAttachment(i)}>
                <Ionicons name="close-circle" size={22} color={colors.textMuted} />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <ActionButton title="Enviar Propuesta" onPress={handleSubmit} />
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
    fontSize: rfonts.xl,
    color: colors.textDark,
    marginLeft: 16,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: rspacing.screen, paddingBottom: scale(100) },
  projectName: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 20,
    color: colors.textDark,
    marginTop: 20,
    marginBottom: rspacing.lg,
  },
  section: { marginBottom: 28 },
  sectionTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.lg,
    color: colors.textDark,
    marginBottom: 12,
  },
  sectionNote: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 13,
    color: colors.textLight,
    lineHeight: 20,
    marginTop: 8,
  },
  amountInput: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: 24,
    color: colors.textDark,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.greyBorder,
    borderRadius: scale(12),
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  textArea: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.lg,
    color: colors.textDark,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.greyBorder,
    borderRadius: scale(12),
    padding: 16,
    minHeight: 120,
    textAlignVertical: 'top',
  },
  charCount: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textMuted,
    marginTop: 8,
  },
  addBtn: {
    alignSelf: 'flex-start',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: colors.primaryLightBg,
    marginTop: 12,
  },
  addBtnText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.primary,
  },
  milestoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.greyBorder,
  },
  milestoneTitleInput: {
    flex: 1,
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.textDark,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.greyBorder,
    borderRadius: 8,
  },
  milestoneInput: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.md,
    color: colors.textDark,
    width: 100,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.greyBorder,
    borderRadius: 8,
  },
  addAnother: {
    marginTop: 12,
  },
  addAnotherText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.primary,
  },
  uploadArea: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: rspacing.lg,
    borderWidth: 2,
    borderColor: colors.greyBorder,
    borderStyle: 'dashed',
    borderRadius: scale(12),
    marginTop: 8,
  },
  uploadText: {
    flex: 1,
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.md,
    color: colors.textLight,
  },
  fileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 12,
    paddingVertical: 8,
  },
  fileName: {
    flex: 1,
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.md,
    color: colors.textDark,
  },
  footer: {
    padding: rspacing.lg,
    paddingBottom: 32,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.greyBorder,
  },
});
