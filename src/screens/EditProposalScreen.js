import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, rspacing, rfonts, scale } from '../constants/theme';

const MAX_CHARS = 2000;

const DEFAULT_COVER_LETTER = `Hola, he revisado los detalles de su proyecto y me parece que mi experiencia en desarrollo frontend se alinea perfectamente con lo que necesitan. Propongo una estructura de trabajo ágil...`;

export default function EditProposalScreen({ navigation, route }) {
  const [amount, setAmount] = useState('1250.00');
  const [coverLetter, setCoverLetter] = useState(DEFAULT_COVER_LETTER);
  const [milestones, setMilestones] = useState([
    { title: 'Entrega inicial proyecto', amount: '625.00', enabled: true },
  ]);
  const [attachments, setAttachments] = useState([
    { name: 'Portfolio_2024.pdf', size: '2.4 MB' },
  ]);

  const toggleMilestone = (index) => {
    const next = [...milestones];
    next[index].enabled = !next[index].enabled;
    setMilestones(next);
  };

  const addMilestone = () => {
    setMilestones([...milestones, { title: '', amount: '', enabled: true }]);
  };

  const removeAttachment = (index) => {
    setAttachments(attachments.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={28} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Editar Propuesta</Text>
      </View>
      <View style={styles.statusBadge}>
        <View style={styles.statusDot} />
        <Text style={styles.statusText}>Estado: Pendiente</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.infoBox}>
          <Ionicons name="information-circle" size={scale(24)} color={colors.primary} />
          <Text style={styles.infoText}>
            Estás editando una propuesta que aún no ha sido vista por el cliente. Puedes
            ajustar los términos libremente.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Detalles de la oferta</Text>
        <Text style={styles.sectionSubtitle}>
          Actualiza los términos económicos y el alcance.
        </Text>
        <Text style={styles.inputLabel}>Monto Total ($)</Text>
        <TextInput
          style={styles.amountInput}
          value={amount}
          onChangeText={setAmount}
          placeholder="0.00"
          placeholderTextColor={colors.textMuted}
          keyboardType="decimal-pad"
        />
        <View style={styles.infoRow}>
          <Ionicons name="information-circle-outline" size={scale(18)} color={colors.primary} />
          <Text style={styles.infoSmall}>
            Recuerda que este es acuerdo directo. El cliente te pagará el monto total sin
            comisiones de plataforma en esta etapa.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Carta de presentación</Text>
        <TextInput
          style={styles.textArea}
          value={coverLetter}
          onChangeText={setCoverLetter}
          placeholder="Describe tu propuesta..."
          placeholderTextColor={colors.textMuted}
          multiline
          numberOfLines={8}
          maxLength={MAX_CHARS}
          textAlignVertical="top"
        />
        <Text style={styles.charCount}>{coverLetter.length}/{MAX_CHARS} carácteres</Text>

        <Text style={styles.sectionTitle}>Hitos del Proyecto</Text>
        <Text style={styles.sectionSubtitle}>Estructura de pagos (opcional)</Text>
        {milestones.map((m, i) => (
          <View key={i} style={styles.milestoneRow}>
            <Switch
              value={m.enabled}
              onValueChange={() => toggleMilestone(i)}
              trackColor={{ false: colors.greyBorder, true: colors.primaryLightBg }}
              thumbColor={m.enabled ? colors.primary : colors.greyLight}
            />
            <TextInput
              style={styles.milestoneTitle}
              value={m.title}
              onChangeText={(t) => {
                const next = [...milestones];
                next[i].title = t;
                setMilestones(next);
              }}
              placeholder="Nombre del hito"
              placeholderTextColor={colors.textMuted}
            />
            <Text style={styles.milestoneAmount}>${m.amount}</Text>
          </View>
        ))}
        <TouchableOpacity style={styles.addLink} onPress={addMilestone}>
          <Ionicons name="add" size={20} color={colors.primary} />
          <Text style={styles.addLinkText}>Agregar otro hito</Text>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Documentos adjuntos</Text>
        {attachments.map((file, i) => (
          <View key={i} style={styles.fileRow}>
            <Ionicons name="document" size={scale(24)} color={colors.red} />
            <View style={styles.fileInfo}>
              <Text style={styles.fileName}>{file.name}</Text>
              <Text style={styles.fileSize}>{file.size}</Text>
            </View>
            <TouchableOpacity onPress={() => removeAttachment(i)}>
              <Ionicons name="trash-outline" size={scale(22)} color={colors.textMuted} />
            </TouchableOpacity>
          </View>
        ))}
        <TouchableOpacity style={styles.uploadLink}>
          <Ionicons name="cloud-upload-outline" size={scale(20)} color={colors.primary} />
          <Text style={styles.uploadLinkText}>Subir nuevo archivo</Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Ionicons name="save-outline" size={scale(22)} color={colors.white} />
          <Text style={styles.saveBtnText}>Guardar cambios</Text>
        </TouchableOpacity>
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
    paddingVertical: rspacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.greyBorder,
  },
  headerTitle: {
    flex: 1,
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.xl,
    color: colors.textDark,
    textAlign: 'center',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginHorizontal: rspacing.screen,
    marginTop: rspacing.sm,
    paddingHorizontal: rspacing.md,
    paddingVertical: rspacing.xs,
    backgroundColor: '#FEF3C7',
    borderRadius: scale(20),
    gap: rspacing.xs,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.orange,
  },
  statusText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.sm,
    color: colors.textDark,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: rspacing.screen, paddingBottom: scale(100) },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: rspacing.sm,
    marginTop: rspacing.lg,
    marginBottom: rspacing.xl,
    padding: rspacing.md,
    backgroundColor: colors.primaryLightBg,
    borderRadius: scale(12),
  },
  infoText: {
    flex: 1,
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textDark,
    lineHeight: scale(20),
  },
  sectionTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.lg,
    color: colors.textDark,
    marginTop: rspacing.xl,
    marginBottom: rspacing.xs,
  },
  sectionSubtitle: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textLight,
    marginBottom: rspacing.md,
  },
  inputLabel: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.sm,
    color: colors.textDark,
    marginBottom: rspacing.xs,
  },
  amountInput: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: scale(24),
    color: colors.textDark,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.greyBorder,
    borderRadius: scale(12),
    paddingHorizontal: rspacing.md,
    paddingVertical: rspacing.md,
    marginBottom: rspacing.sm,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: rspacing.xs,
    marginBottom: rspacing.lg,
  },
  infoSmall: {
    flex: 1,
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.xs,
    color: colors.textLight,
    lineHeight: scale(16),
  },
  textArea: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.md,
    color: colors.textDark,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.greyBorder,
    borderRadius: scale(12),
    padding: rspacing.md,
    minHeight: scale(140),
    marginBottom: rspacing.xs,
  },
  charCount: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.xs,
    color: colors.textMuted,
    marginBottom: rspacing.lg,
  },
  milestoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: rspacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.greyBorder,
    gap: rspacing.md,
  },
  milestoneTitle: {
    flex: 1,
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.md,
    color: colors.textDark,
  },
  milestoneAmount: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.textDark,
  },
  addLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: rspacing.xs,
    marginTop: rspacing.md,
    marginBottom: rspacing.xl,
  },
  addLinkText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.primary,
  },
  fileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: rspacing.md,
    gap: rspacing.md,
  },
  fileInfo: { flex: 1 },
  fileName: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.textDark,
  },
  fileSize: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.xs,
    color: colors.textMuted,
    marginTop: 2,
  },
  uploadLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: rspacing.xs,
    marginBottom: rspacing.xl,
  },
  uploadLinkText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.primary,
  },
  footer: {
    padding: rspacing.screen,
    paddingBottom: scale(32),
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.greyBorder,
  },
  saveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: rspacing.sm,
    paddingVertical: rspacing.md,
    backgroundColor: colors.primary,
    borderRadius: scale(12),
    minHeight: scale(52),
  },
  saveBtnText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.lg,
    color: colors.white,
  },
});
