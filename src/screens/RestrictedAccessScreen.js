import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, scale } from '../constants/theme';
import useResponsiveStyles from '../hooks/useResponsiveStyles';

function createStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  const modalMax = Math.min(layout.width - pad * 2, layout.maxContentWidth + pad);
  return StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
      justifyContent: 'center',
      alignItems: 'center',
      padding: pad,
    },
    modal: {
      backgroundColor: colors.white,
      borderRadius: scale(20),
      padding: rs.xl,
      width: '100%',
      maxWidth: modalMax,
      alignItems: 'center',
    },
    iconWrapper: {
      width: scale(72),
      height: scale(72),
      borderRadius: scale(36),
      backgroundColor: colors.primaryLightBg,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: rs.lg,
    },
    title: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.textDark,
      marginBottom: rs.sm,
      textAlign: 'center',
    },
    message: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textLight,
      lineHeight: scale(22),
      textAlign: 'center',
      marginBottom: rs.lg,
    },
    button: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: rs.sm,
      width: '100%',
      paddingVertical: rs.md,
      backgroundColor: colors.primary,
      borderRadius: scale(12),
      marginBottom: rs.lg,
    },
    buttonText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.lg,
      color: colors.white,
    },
    linkText: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textLight,
      marginBottom: rs.lg,
    },
    footerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.sm,
    },
    footerText: {
      flex: 1,
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textMuted,
      textAlign: 'center',
    },
  });
}

export default function RestrictedAccessScreen({ visible, onVerify, onDismiss }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createStyles);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onDismiss}
    >
      <TouchableWithoutFeedback onPress={onDismiss}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={styles.modal}>
              <View style={styles.iconWrapper}>
                <Ionicons name="lock-closed" size={scale(40)} color={colors.primary} />
              </View>
              <Text style={styles.title}>{t('restrictedAccess.title')}</Text>
              <Text style={styles.message}>{t('restrictedAccess.message')}</Text>

              <TouchableOpacity style={styles.button} onPress={onVerify}>
                <Text style={styles.buttonText}>{t('restrictedAccess.verifyNow')}</Text>
                <Ionicons name="arrow-forward" size={scale(18)} color={colors.white} />
              </TouchableOpacity>

              <TouchableOpacity onPress={onDismiss}>
                <Text style={styles.linkText}>{t('restrictedAccess.backDashboard')}</Text>
              </TouchableOpacity>

              <View style={styles.footerRow}>
                <Ionicons name="shield-checkmark" size={scale(14)} color={colors.textMuted} />
                <Text style={styles.footerText}>{t('restrictedAccess.footer')}</Text>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}
