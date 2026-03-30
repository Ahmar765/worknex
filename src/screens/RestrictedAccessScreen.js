import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/theme';

export default function RestrictedAccessScreen({ visible, onVerify, onDismiss }) {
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
                <Ionicons name="lock-closed" size={40} color={colors.primary} />
              </View>
              <Text style={styles.title}>Acceso Restringido</Text>
              <Text style={styles.message}>
                Para proteger la seguridad y calidad de WORKNEX, necesitamos
                verificar tu identidad antes de mostrar la información completa
                y los detalles de las propuestas.
              </Text>

              <TouchableOpacity style={styles.button} onPress={onVerify}>
                <Text style={styles.buttonText}>Verificar ahora</Text>
                <Ionicons name="arrow-forward" size={18} color={colors.white} />
              </TouchableOpacity>

              <TouchableOpacity onPress={onDismiss}>
                <Text style={styles.linkText}>Volver al Dashboard</Text>
              </TouchableOpacity>

              <View style={styles.footerRow}>
                <Ionicons name="shield-checkmark" size={14} color={colors.textMuted} />
                <Text style={styles.footerText}>
                  Tus datos están protegidos y no serán compartidos sin tu
                  consentimiento.
                </Text>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modal: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 32,
    width: '100%',
    maxWidth: 360,
    alignItems: 'center',
  },
  iconWrapper: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.primaryLightBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  title: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 20,
    color: colors.textDark,
    marginBottom: 12,
    textAlign: 'center',
  },
  message: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 14,
    color: colors.textLight,
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: 24,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    width: '100%',
    paddingVertical: 16,
    backgroundColor: colors.primary,
    borderRadius: 12,
    marginBottom: 20,
  },
  buttonText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: 16,
    color: colors.white,
  },
  linkText: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 14,
    color: colors.textLight,
    marginBottom: 24,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  footerText: {
    flex: 1,
    fontFamily: 'Quicksand_500Medium',
    fontSize: 12,
    color: colors.textMuted,
    textAlign: 'center',
  },
});
