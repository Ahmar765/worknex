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
import { colors, scale } from '../constants/theme';
import { useTranslation } from 'react-i18next';
import useResponsiveStyles from '../hooks/useResponsiveStyles';

function createReportDetailsStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  const columnMax = Math.min(layout.width - pad * 2, 600);
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: pad,
      paddingVertical: rs.md,
      borderBottomWidth: 1,
      borderBottomColor: colors.greyBorder,
    },
    headerTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.textDark,
      marginLeft: rs.md,
    },
    progressBar: {
      paddingHorizontal: pad,
      paddingVertical: rs.md,
    },
    progressText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.sm,
      color: colors.textLight,
      marginBottom: rs.sm,
    },
    progressTrack: {
      height: scale(4),
      backgroundColor: colors.greyBorder,
      borderRadius: scale(2),
      overflow: 'hidden',
    },
    progressFill: {
      height: '100%',
      backgroundColor: colors.primary,
    },
    scroll: { flex: 1 },
    scrollContent: { flexGrow: 1, alignItems: 'center', paddingBottom: scale(120) },
    scrollColumn: { width: '100%', maxWidth: columnMax, alignSelf: 'center' },
    label: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textDark,
      marginBottom: rs.sm,
      marginTop: rs.lg,
    },
    textArea: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.lg,
      color: colors.textDark,
      backgroundColor: colors.white,
      borderWidth: 1,
      borderColor: colors.greyBorder,
      borderRadius: scale(12),
      padding: rs.md,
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
      gap: rs.md,
      padding: rs.xl,
      borderWidth: 2,
      borderColor: colors.greyBorder,
      borderStyle: 'dashed',
      borderRadius: scale(12),
      marginTop: rs.sm,
    },
    uploadText: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textLight,
    },
    uploadHint: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textMuted,
      marginTop: rs.sm,
      marginBottom: rs.md,
    },
    fileRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.md,
      paddingVertical: rs.sm,
    },
    fileInfo: { flex: 1 },
    fileName: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textDark,
    },
    fileMeta: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textMuted,
    },
    infoBox: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: rs.md,
      marginTop: rs.xl,
      padding: rs.md,
      backgroundColor: colors.primaryLightBg,
      borderRadius: scale(12),
    },
    infoText: {
      flex: 1,
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textDark,
      lineHeight: scale(20),
    },
    footer: {
      padding: pad,
      paddingBottom: scale(32),
      backgroundColor: colors.white,
      borderTopWidth: 1,
      borderTopColor: colors.greyBorder,
    },
    cancelBtn: {
      alignItems: 'center',
      paddingVertical: rs.md,
      marginTop: rs.sm,
    },
    cancelText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textDark,
    },
  });
}

export default function ReportDetailsScreen({ navigation, route }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createReportDetailsStyles);
  const [description, setDescription] = useState('');
  const [attachments, setAttachments] = useState([
    { name: 'captura_conversacion_01.jpg', size: '2.4 MB' },
  ]);

  const removeAttachment = (index) => {
    setAttachments(attachments.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    navigation.navigate('ReportReceived', {
      projectName: route?.params?.projectName || t('serviceOrder.reportProjectSample'),
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={scale(24)} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('reportDetails.title')}</Text>
      </View>

      <View style={styles.progressBar}>
        <Text style={styles.progressText}>{t('reportDetails.step')}</Text>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: '100%' }]} />
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.scrollColumn}>
          <Text style={styles.label}>{t('reportDetails.describe')}</Text>
          <TextInput
            style={styles.textArea}
            value={description}
            onChangeText={setDescription}
            placeholder={t('reportDetails.placeholder')}
            placeholderTextColor={colors.textMuted}
            multiline
            numberOfLines={4}
          />

          <Text style={styles.label}>
            {t('reportDetails.evidence')} <Text style={styles.optional}>{t('reportDetails.optional')}</Text>
          </Text>
          <TouchableOpacity style={styles.uploadArea}>
            <Ionicons name="cloud-upload-outline" size={scale(40)} color={colors.primary} />
            <Text style={styles.uploadText}>{t('reportDetails.tapUpload')}</Text>
          </TouchableOpacity>
          <Text style={styles.uploadHint}>{t('reportDetails.uploadHint')}</Text>

          {attachments.map((file, i) => (
            <View key={i} style={styles.fileRow}>
              <Ionicons name="document" size={scale(20)} color={colors.textLight} />
              <View style={styles.fileInfo}>
                <Text style={styles.fileName}>{file.name}</Text>
                <Text style={styles.fileMeta}>{file.size} • {t('reportDetails.completed')}</Text>
              </View>
              <TouchableOpacity onPress={() => removeAttachment(i)}>
                <Ionicons name="close-circle" size={scale(24)} color={colors.textMuted} />
              </TouchableOpacity>
            </View>
          ))}

          <View style={styles.infoBox}>
            <Ionicons name="information-circle" size={scale(20)} color={colors.primary} />
            <Text style={styles.infoText}>{t('reportDetails.info')}</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <ActionButton title={t('reportDetails.submit')} onPress={handleSubmit} />
        <TouchableOpacity
          style={styles.cancelBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.cancelText}>{t('reportDetails.cancel')}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
