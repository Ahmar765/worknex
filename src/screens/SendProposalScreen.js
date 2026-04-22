import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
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
import useResponsiveStyles from '../hooks/useResponsiveStyles';

const MAX_CHARS = 2900;

function createSendProposalStyles(layout) {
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
      paddingVertical: rs.lg,
      borderBottomWidth: 1,
      borderBottomColor: colors.greyBorder,
    },
    headerTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.textDark,
      marginLeft: rs.md,
    },
    scroll: { flex: 1 },
    scrollContent: { flexGrow: 1, alignItems: 'center', paddingBottom: scale(100) },
    scrollColumn: { width: '100%', maxWidth: columnMax, alignSelf: 'center' },
    projectName: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: scale(20),
      color: colors.textDark,
      marginTop: rs.lg,
      marginBottom: rs.lg,
    },
    section: { marginBottom: scale(28) },
    sectionTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.textDark,
      marginBottom: rs.sm,
    },
    sectionNote: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: scale(13),
      color: colors.textLight,
      lineHeight: scale(20),
      marginTop: rs.sm,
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
      paddingVertical: scale(14),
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
      minHeight: scale(120),
      textAlignVertical: 'top',
    },
    charCount: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textMuted,
      marginTop: rs.sm,
    },
    addBtn: {
      alignSelf: 'flex-start',
      paddingVertical: scale(10),
      paddingHorizontal: rs.md,
      borderRadius: scale(8),
      backgroundColor: colors.primaryLightBg,
      marginTop: rs.sm,
    },
    addBtnText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.primary,
    },
    milestoneRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.sm,
      marginTop: rs.md,
      paddingVertical: rs.sm,
      borderBottomWidth: 1,
      borderBottomColor: colors.greyBorder,
    },
    milestoneTitleInput: {
      flex: 1,
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textDark,
      paddingVertical: rs.sm,
      paddingHorizontal: rs.sm,
      backgroundColor: colors.white,
      borderWidth: 1,
      borderColor: colors.greyBorder,
      borderRadius: scale(8),
    },
    milestoneInput: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textDark,
      width: scale(100),
      paddingVertical: rs.sm,
      paddingHorizontal: rs.sm,
      backgroundColor: colors.white,
      borderWidth: 1,
      borderColor: colors.greyBorder,
      borderRadius: scale(8),
    },
    addAnother: {
      marginTop: rs.sm,
    },
    addAnotherText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.primary,
    },
    uploadArea: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.sm,
      padding: rs.lg,
      borderWidth: 2,
      borderColor: colors.greyBorder,
      borderStyle: 'dashed',
      borderRadius: scale(12),
      marginTop: rs.sm,
    },
    uploadText: {
      flex: 1,
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textLight,
    },
    fileRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.sm,
      marginTop: rs.sm,
      paddingVertical: rs.sm,
    },
    fileName: {
      flex: 1,
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textDark,
    },
    footer: {
      padding: rs.lg,
      paddingBottom: scale(32),
      backgroundColor: colors.white,
      borderTopWidth: 1,
      borderTopColor: colors.greyBorder,
    },
  });
}

export default function SendProposalScreen({ navigation, route }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createSendProposalStyles);
  const [amount, setAmount] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [milestones, setMilestones] = useState([{ title: '', amount: '' }]);
  const [attachments, setAttachments] = useState(['Portfolio_2023.pdf']);
  const projectName = route?.params?.projectName || t('sendProposal.defaultProject');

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
          <Ionicons name="chevron-back" size={scale(24)} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('sendProposal.title')}</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.scrollColumn}>
          <Text style={styles.projectName}>{projectName}</Text>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('sendProposal.amountQuestion')}</Text>
            <TextInput
              style={styles.amountInput}
              value={amount}
              onChangeText={setAmount}
              placeholder="0.00"
              placeholderTextColor={colors.textMuted}
              keyboardType="decimal-pad"
            />
            <Text style={styles.sectionNote}>{t('sendProposal.amountNote')}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('sendProposal.coverTitle')}</Text>
            <TextInput
              style={styles.textArea}
              value={coverLetter}
              onChangeText={setCoverLetter}
              placeholder={t('sendProposal.coverPlaceholder')}
              placeholderTextColor={colors.textMuted}
              multiline
              numberOfLines={6}
              maxLength={MAX_CHARS}
            />
            <Text style={styles.charCount}>{coverLetter.length}/{MAX_CHARS}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('sendProposal.milestonesTitle')}</Text>
            <Text style={styles.sectionNote}>{t('sendProposal.milestonesNote')}</Text>
            <TouchableOpacity style={styles.addBtn} onPress={addMilestone}>
              <Text style={styles.addBtnText}>{t('sendProposal.add')}</Text>
            </TouchableOpacity>
            {milestones.map((m, i) => (
              <View key={i} style={styles.milestoneRow}>
                <TextInput
                  style={styles.milestoneTitleInput}
                  value={m.title}
                  onChangeText={(val) => {
                    const next = [...milestones];
                    next[i].title = val;
                    setMilestones(next);
                  }}
                  placeholder={t('sendProposal.milestoneName')}
                  placeholderTextColor={colors.textMuted}
                />
                <TextInput
                  style={styles.milestoneInput}
                  value={m.amount}
                  onChangeText={(val) => {
                    const next = [...milestones];
                    next[i].amount = val;
                    setMilestones(next);
                  }}
                  placeholder={t('sendProposal.amount')}
                  placeholderTextColor={colors.textMuted}
                  keyboardType="decimal-pad"
                />
              </View>
            ))}
            <TouchableOpacity style={styles.addAnother} onPress={addMilestone}>
              <Text style={styles.addAnotherText}>{t('sendProposal.addAnotherMilestone')}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('sendProposal.attachments')}</Text>
            <TouchableOpacity style={styles.uploadArea}>
              <Ionicons name="document-attach-outline" size={scale(32)} color={colors.primary} />
              <Text style={styles.uploadText}>{t('sendProposal.uploadHint')}</Text>
            </TouchableOpacity>
            {attachments.map((file, i) => (
              <View key={i} style={styles.fileRow}>
                <Ionicons name="document" size={scale(20)} color={colors.textLight} />
                <Text style={styles.fileName}>{file}</Text>
                <TouchableOpacity onPress={() => removeAttachment(i)}>
                  <Ionicons name="close-circle" size={scale(22)} color={colors.textMuted} />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <ActionButton title={t('sendProposal.submit')} onPress={handleSubmit} />
      </View>
    </SafeAreaView>
  );
}
