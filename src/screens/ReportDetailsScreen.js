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

export default function ReportDetailsScreen({ navigation, route }) {
  const [description, setDescription] = useState('');
  const [attachments, setAttachments] = useState([
    { name: 'captura_conversacion_01.jpg', size: '2.4 MB', status: 'Completado' },
  ]);

  const removeAttachment = (index) => {
    setAttachments(attachments.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    navigation.navigate('ReportReceived', {
      projectName: route?.params?.projectName || 'Diseño de Logotipo Corporativo',
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detalles del Reporte</Text>
      </View>

      <View style={styles.progressBar}>
        <Text style={styles.progressText}>Paso 2 de 2</Text>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: '100%' }]} />
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.label}>Describe el problema con detalle</Text>
        <TextInput
          style={styles.textArea}
          value={description}
          onChangeText={setDescription}
          placeholder="Escribe aquí..."
          placeholderTextColor={colors.textMuted}
          multiline
          numberOfLines={4}
        />

        <Text style={styles.label}>
          Adjuntar evidencia <Text style={styles.optional}>(Opcional)</Text>
        </Text>
        <TouchableOpacity style={styles.uploadArea}>
          <Ionicons name="cloud-upload-outline" size={40} color={colors.primary} />
          <Text style={styles.uploadText}>Toca para subir archivos</Text>
        </TouchableOpacity>
        <Text style={styles.uploadHint}>
          Capturas de pantalla, documentos o registros de chat (JPG, PNG, PDF)
        </Text>

        {attachments.map((file, i) => (
          <View key={i} style={styles.fileRow}>
            <Ionicons name="document" size={20} color={colors.textLight} />
            <View style={styles.fileInfo}>
              <Text style={styles.fileName}>{file.name}</Text>
              <Text style={styles.fileMeta}>{file.size} • {file.status}</Text>
            </View>
            <TouchableOpacity onPress={() => removeAttachment(i)}>
              <Ionicons name="close-circle" size={24} color={colors.textMuted} />
            </TouchableOpacity>
          </View>
        ))}

        <View style={styles.infoBox}>
          <Ionicons name="information-circle" size={20} color={colors.primary} />
          <Text style={styles.infoText}>
            WORKNEX revisará este reporte y los registros del chat para mediar en la
            situación. No compartas datos sensibles.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <ActionButton title="Enviar Reporte" onPress={handleSubmit} />
        <TouchableOpacity
          style={styles.cancelBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.cancelText}>Cancelar</Text>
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
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.xl,
    color: colors.textDark,
    marginLeft: rspacing.md,
  },
  progressBar: {
    paddingHorizontal: rspacing.screen,
    paddingVertical: rspacing.md,
  },
  progressText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.sm,
    color: colors.textLight,
    marginBottom: 8,
  },
  progressTrack: {
    height: 4,
    backgroundColor: colors.greyBorder,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: rspacing.screen, paddingBottom: scale(120) },
  label: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.textDark,
    marginBottom: rspacing.sm,
    marginTop: rspacing.lg,
  },
  textArea: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.lg,
    color: colors.textDark,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.greyBorder,
    borderRadius: scale(12),
    padding: rspacing.md,
    minHeight: scale(100),
    textAlignVertical: 'top',
  },
  optional: {
    fontFamily: 'Quicksand_500Medium',
    color: colors.textMuted,
  },
  uploadArea: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: rspacing.md,
    padding: rspacing.xl,
    borderWidth: 2,
    borderColor: colors.greyBorder,
    borderStyle: 'dashed',
    borderRadius: scale(12),
    marginTop: rspacing.sm,
  },
  uploadText: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.md,
    color: colors.textLight,
  },
  uploadHint: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textMuted,
    marginTop: rspacing.sm,
    marginBottom: rspacing.md,
  },
  fileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: rspacing.md,
    paddingVertical: rspacing.sm,
  },
  fileInfo: { flex: 1 },
  fileName: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.textDark,
  },
  fileMeta: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textMuted,
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: rspacing.md,
    marginTop: rspacing.xl,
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
  footer: {
    padding: rspacing.screen,
    paddingBottom: scale(32),
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.greyBorder,
  },
  cancelBtn: {
    alignItems: 'center',
    paddingVertical: rspacing.md,
    marginTop: rspacing.sm,
  },
  cancelText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.textDark,
  },
});
