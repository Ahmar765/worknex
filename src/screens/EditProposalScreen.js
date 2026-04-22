import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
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
import { colors, scale } from '../constants/theme';
import useResponsiveStyles from '../hooks/useResponsiveStyles';

const MAX_CHARS = 2000;

function createEditProposalStyles(layout) {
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
      flex: 1,
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.textDark,
      textAlign: 'center',
    },
    statusBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      alignSelf: 'flex-start',
      marginHorizontal: pad,
      marginTop: rs.sm,
      paddingHorizontal: rs.md,
      paddingVertical: rs.xs,
      backgroundColor: '#FEF3C7',
      borderRadius: scale(20),
      gap: rs.xs,
    },
    statusDot: {
      width: scale(6),
      height: scale(6),
      borderRadius: scale(3),
      backgroundColor: colors.orange,
    },
    statusText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.sm,
      color: colors.textDark,
    },
    scroll: { flex: 1 },
    scrollContent: { flexGrow: 1, alignItems: 'center', paddingBottom: scale(100) },
    scrollColumn: { width: '100%', maxWidth: columnMax, alignSelf: 'center' },
    infoBox: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: rs.sm,
      marginTop: rs.lg,
      marginBottom: rs.xl,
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
    sectionTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.textDark,
      marginTop: rs.xl,
      marginBottom: rs.xs,
    },
    sectionSubtitle: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textLight,
      marginBottom: rs.md,
    },
    inputLabel: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.sm,
      color: colors.textDark,
      marginBottom: rs.xs,
    },
    amountInput: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: scale(24),
      color: colors.textDark,
      backgroundColor: colors.white,
      borderWidth: 1,
      borderColor: colors.greyBorder,
      borderRadius: scale(12),
      paddingHorizontal: rs.md,
      paddingVertical: rs.md,
      marginBottom: rs.sm,
    },
    infoRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: rs.xs,
      marginBottom: rs.lg,
    },
    infoSmall: {
      flex: 1,
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.xs,
      color: colors.textLight,
      lineHeight: scale(16),
    },
    textArea: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textDark,
      backgroundColor: colors.white,
      borderWidth: 1,
      borderColor: colors.greyBorder,
      borderRadius: scale(12),
      padding: rs.md,
      minHeight: scale(140),
      marginBottom: rs.xs,
    },
    charCount: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.xs,
      color: colors.textMuted,
      marginBottom: rs.lg,
    },
    milestoneRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: rs.md,
      borderBottomWidth: 1,
      borderBottomColor: colors.greyBorder,
      gap: rs.md,
    },
    milestoneTitle: {
      flex: 1,
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textDark,
    },
    milestoneAmount: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textDark,
    },
    addLink: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.xs,
      marginTop: rs.md,
      marginBottom: rs.xl,
    },
    addLinkText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.primary,
    },
    fileRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: rs.md,
      gap: rs.md,
    },
    fileInfo: { flex: 1 },
    fileName: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textDark,
    },
    fileSize: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.xs,
      color: colors.textMuted,
      marginTop: scale(2),
    },
    uploadLink: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.xs,
      marginBottom: rs.xl,
    },
    uploadLinkText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.primary,
    },
    footer: {
      padding: pad,
      paddingBottom: scale(32),
      backgroundColor: colors.white,
      borderTopWidth: 1,
      borderTopColor: colors.greyBorder,
    },
    saveBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: rs.sm,
      paddingVertical: rs.md,
      backgroundColor: colors.primary,
      borderRadius: scale(12),
      minHeight: scale(52),
    },
    saveBtnText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.lg,
      color: colors.white,
    },
  });
}

export default function EditProposalScreen({ navigation, route }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createEditProposalStyles);
  const [amount, setAmount] = useState('1250.00');
  const [coverLetter, setCoverLetter] = useState(() => t('editProposal.defaultCover'));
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
          <Ionicons name="close" size={scale(28)} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('editProposal.title')}</Text>
      </View>
      <View style={styles.statusBadge}>
        <View style={styles.statusDot} />
        <Text style={styles.statusText}>{t('editProposal.status')}</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.scrollColumn}>
          <View style={styles.infoBox}>
            <Ionicons name="information-circle" size={scale(24)} color={colors.primary} />
            <Text style={styles.infoText}>{t('editProposal.info')}</Text>
          </View>

          <Text style={styles.sectionTitle}>{t('editProposal.offerDetails')}</Text>
          <Text style={styles.sectionSubtitle}>{t('editProposal.offerSubtitle')}</Text>
          <Text style={styles.inputLabel}>{t('editProposal.totalLabel')}</Text>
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
            <Text style={styles.infoSmall}>{t('editProposal.infoSmall')}</Text>
          </View>

          <Text style={styles.sectionTitle}>{t('editProposal.coverTitle')}</Text>
          <TextInput
            style={styles.textArea}
            value={coverLetter}
            onChangeText={setCoverLetter}
            placeholder={t('editProposal.coverPlaceholder')}
            placeholderTextColor={colors.textMuted}
            multiline
            numberOfLines={8}
            maxLength={MAX_CHARS}
            textAlignVertical="top"
          />
          <Text style={styles.charCount}>
            {coverLetter.length}/{MAX_CHARS} {t('editProposal.chars')}
          </Text>

          <Text style={styles.sectionTitle}>{t('editProposal.milestonesTitle')}</Text>
          <Text style={styles.sectionSubtitle}>{t('editProposal.milestonesSubtitle')}</Text>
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
                onChangeText={(val) => {
                  const next = [...milestones];
                  next[i].title = val;
                  setMilestones(next);
                }}
                placeholder={t('sendProposal.milestoneName')}
                placeholderTextColor={colors.textMuted}
              />
              <Text style={styles.milestoneAmount}>${m.amount}</Text>
            </View>
          ))}
          <TouchableOpacity style={styles.addLink} onPress={addMilestone}>
            <Ionicons name="add" size={scale(20)} color={colors.primary} />
            <Text style={styles.addLinkText}>{t('editProposal.addMilestone')}</Text>
          </TouchableOpacity>

          <Text style={styles.sectionTitle}>{t('editProposal.attachmentsTitle')}</Text>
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
            <Text style={styles.uploadLinkText}>{t('editProposal.uploadNew')}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Ionicons name="save-outline" size={scale(22)} color={colors.white} />
          <Text style={styles.saveBtnText}>{t('editProposal.save')}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
