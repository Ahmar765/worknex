import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ActionButton from '../components/ActionButton';
import { colors, scale } from '../constants/theme';
import useResponsiveStyles from '../hooks/useResponsiveStyles';

function createDisclaimerModalStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  const columnMax = Math.min(layout.width - pad * 2, 600);
  const modalMax = Math.min(columnMax, scale(400));
  return StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
      justifyContent: 'center',
      alignItems: 'center',
      padding: rs.lg,
    },
    backdrop: {
      ...StyleSheet.absoluteFillObject,
    },
    modal: {
      backgroundColor: colors.white,
      borderRadius: scale(20),
      padding: rs.xl,
      width: '100%',
      maxWidth: modalMax,
      alignItems: 'center',
    },
    iconWrap: {
      position: 'relative',
      marginBottom: rs.lg,
    },
    exclamationBadge: {
      position: 'absolute',
      bottom: scale(-4),
      right: scale(-8),
      width: scale(24),
      height: scale(24),
      borderRadius: scale(12),
      backgroundColor: colors.orange,
      alignItems: 'center',
      justifyContent: 'center',
    },
    exclamationText: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.white,
    },
    title: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.textDark,
      marginBottom: rs.md,
      textAlign: 'center',
    },
    message: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textLight,
      textAlign: 'center',
      lineHeight: scale(22),
      marginBottom: rs.xl,
    },
  });
}

export default function DisclaimerModalScreen({ navigation }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createDisclaimerModalStyles);
  const onAccept = () => navigation.goBack();

  return (
    <Modal visible={true} transparent animationType="fade">
      <View style={styles.overlay}>
        <Pressable style={styles.backdrop} onPress={onAccept} />
        <View style={styles.modal}>
          <View style={styles.iconWrap}>
            <Ionicons name="shield-checkmark" size={scale(48)} color={colors.primary} />
            <View style={styles.exclamationBadge}>
              <Text style={styles.exclamationText}>!</Text>
            </View>
          </View>
          <Text style={styles.title}>{t('disclaimerModal.title')}</Text>
          <Text style={styles.message}>{t('disclaimerModal.message')}</Text>
          <ActionButton title={t('disclaimerModal.understood')} onPress={onAccept} />
        </View>
      </View>
    </Modal>
  );
}
