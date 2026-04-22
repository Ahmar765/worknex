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
import { colors, scale } from '../constants/theme';
import useResponsiveStyles from '../hooks/useResponsiveStyles';

function createSendRevisionStyles(layout) {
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
      marginLeft: rs.md,
    },
    scroll: { flex: 1 },
    scrollContent: { flexGrow: 1, alignItems: 'center', paddingBottom: scale(100) },
    scrollColumn: { width: '100%', maxWidth: columnMax, alignSelf: 'center' },
    sectionTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.textDark,
      marginTop: rs.xl,
      marginBottom: rs.md,
    },
    previousCard: {
      backgroundColor: colors.white,
      borderRadius: scale(16),
      padding: rs.lg,
      borderWidth: 1,
      borderColor: colors.greyBorder,
      marginBottom: rs.xl,
    },
    previousHeader: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
      marginBottom: rs.sm,
    },
    viewedBtn: {
      paddingHorizontal: rs.md,
      paddingVertical: rs.xs,
      backgroundColor: colors.primary,
      borderRadius: scale(8),
    },
    viewedBtnText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.sm,
      color: colors.white,
    },
    placeholderBox: {
      height: scale(120),
      backgroundColor: colors.greyBorder,
      borderRadius: scale(12),
      marginBottom: rs.md,
      overflow: 'hidden',
    },
    placeholderInner: {
      flex: 1,
      backgroundColor: colors.greyLight,
      margin: scale(8),
      borderRadius: scale(8),
    },
    versionTag: {
      alignSelf: 'flex-start',
      paddingHorizontal: rs.sm,
      paddingVertical: scale(2),
      backgroundColor: colors.primaryLightBg,
      borderRadius: scale(8),
      marginBottom: rs.md,
    },
    versionTagText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.xs,
      color: colors.primary,
    },
    previousDetails: {
      flexDirection: 'row',
      gap: rs.xl,
      marginBottom: rs.md,
    },
    detailItem: {},
    detailLabel: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.xs,
      color: colors.textMuted,
    },
    detailValue: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textDark,
    },
    previousMsgLabel: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.xs,
      color: colors.textMuted,
      marginBottom: scale(4),
    },
    previousMsg: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textLight,
      fontStyle: 'italic',
    },
    newVersionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.md,
      marginBottom: rs.md,
    },
    versionNumber: {
      width: scale(32),
      height: scale(32),
      borderRadius: scale(16),
      backgroundColor: colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    versionNumberText: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.md,
      color: colors.white,
    },
    newVersionTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.textDark,
    },
    inputsRow: {
      flexDirection: 'row',
      gap: rs.md,
      marginBottom: rs.xl,
    },
    inputGroup: { flex: 1 },
    inputLabel: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textDark,
      marginBottom: rs.xs,
    },
    input: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textDark,
      backgroundColor: colors.white,
      borderWidth: 1,
      borderColor: colors.greyBorder,
      borderRadius: scale(12),
      paddingHorizontal: rs.md,
      paddingVertical: rs.sm,
    },
    revisionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: rs.sm,
    },
    revisionMessageTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.textDark,
      flex: 1,
      marginRight: rs.sm,
    },
    optionalTag: {
      paddingHorizontal: rs.sm,
      paddingVertical: scale(2),
      backgroundColor: colors.primaryLightBg,
      borderRadius: scale(8),
    },
    optionalText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.xs,
      color: colors.primary,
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
      minHeight: scale(100),
      marginBottom: rs.lg,
    },
    infoBox: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: rs.sm,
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
    sendBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: rs.sm,
      paddingVertical: rs.md,
      backgroundColor: colors.primary,
      borderRadius: scale(12),
      minHeight: scale(52),
    },
    sendBtnText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.lg,
      color: colors.white,
    },
  });
}

export default function SendRevisionScreen({ navigation, route }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createSendRevisionStyles);
  const [newBudget, setNewBudget] = useState('0.00');
  const [newDays, setNewDays] = useState('0');
  const [revisionMessage, setRevisionMessage] = useState('');

  const handleSend = () => {
    navigation.replace('ProposalSent');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={scale(24)} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('sendRevision.title')}</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.scrollColumn}>
          <Text style={styles.sectionTitle}>{t('sendRevision.previousProposal')}</Text>
          <View style={styles.previousCard}>
            <View style={styles.previousHeader}>
              <TouchableOpacity style={styles.viewedBtn}>
                <Text style={styles.viewedBtnText}>{t('sendRevision.viewed')}</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.placeholderBox}>
              <View style={styles.placeholderInner} />
            </View>
            <View style={styles.versionTag}>
              <Text style={styles.versionTagText}>{t('sendRevision.version1')}</Text>
            </View>
            <View style={styles.previousDetails}>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>{t('sendRevision.budget')}</Text>
                <Text style={styles.detailValue}>$500 USD</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>{t('sendRevision.delivery')}</Text>
                <Text style={styles.detailValue}>{t('sendRevision.days7')}</Text>
              </View>
            </View>
            <Text style={styles.previousMsgLabel}>{t('sendRevision.prevMessage')}</Text>
            <Text style={styles.previousMsg} numberOfLines={2}>
              "{t('sendRevision.prevSnippet')}"
            </Text>
          </View>

          <View style={styles.newVersionHeader}>
            <View style={styles.versionNumber}>
              <Text style={styles.versionNumberText}>2</Text>
            </View>
            <Text style={styles.newVersionTitle}>{t('sendRevision.newVersion')}</Text>
          </View>
          <View style={styles.inputsRow}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>{t('sendRevision.newBudget')}</Text>
              <TextInput
                style={styles.input}
                value={newBudget}
                onChangeText={setNewBudget}
                placeholder={t('sendRevision.budgetPlaceholder')}
                placeholderTextColor={colors.textMuted}
                keyboardType="decimal-pad"
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>{t('sendRevision.newTimeline')}</Text>
              <TextInput
                style={styles.input}
                value={newDays}
                onChangeText={setNewDays}
                placeholder={t('sendRevision.daysPlaceholder')}
                placeholderTextColor={colors.textMuted}
                keyboardType="number-pad"
              />
            </View>
          </View>

          <View style={styles.revisionHeader}>
            <Text style={styles.revisionMessageTitle}>{t('sendRevision.revisionMessage')}</Text>
            <View style={styles.optionalTag}>
              <Text style={styles.optionalText}>{t('common.optional')}</Text>
            </View>
          </View>
          <TextInput
            style={styles.textArea}
            value={revisionMessage}
            onChangeText={setRevisionMessage}
            placeholder={t('sendRevision.revisionPlaceholder')}
            placeholderTextColor={colors.textMuted}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />

          <View style={styles.infoBox}>
            <Ionicons name="information-circle" size={scale(20)} color={colors.primary} />
            <Text style={styles.infoText}>{t('sendRevision.infoArchive')}</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
          <Text style={styles.sendBtnText}>{t('sendRevision.submit')}</Text>
          <Ionicons name="arrow-forward" size={scale(22)} color={colors.white} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
