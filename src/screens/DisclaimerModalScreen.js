import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ActionButton from '../components/ActionButton';
import { colors, rspacing, rfonts, scale } from '../constants/theme';

export default function DisclaimerModalScreen({ navigation }) {
  const onAccept = () => navigation.goBack();

  return (
    <Modal visible={true} transparent animationType="fade">
      <View style={styles.overlay}>
        <Pressable style={styles.backdrop} onPress={onAccept} />
        <View style={styles.modal}>
          <View style={styles.iconWrap}>
            <Ionicons name="shield-checkmark" size={48} color={colors.primary} />
            <View style={styles.exclamationBadge}>
              <Text style={styles.exclamationText}>!</Text>
            </View>
          </View>
          <Text style={styles.title}>Descargo de Responsabilidad</Text>
          <Text style={styles.message}>
            Este documento es una plantilla referencial y no constituye asesoría
            legal. Los modelos disponibles en WORKNEX son formatos estandarizados
            destinados a la orientación general. Recomendamos revisar, adaptar y
            validar su contenido con un profesional calificado antes de su uso
            oficial o presentación ante terceros.
          </Text>
          <ActionButton title="Entendido" onPress={onAccept} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: rspacing.lg,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  modal: {
    backgroundColor: colors.white,
    borderRadius: scale(20),
    padding: rspacing.xl,
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
  },
  iconWrap: {
    position: 'relative',
    marginBottom: rspacing.lg,
  },
  exclamationBadge: {
    position: 'absolute',
    bottom: -4,
    right: -8,
    width: scale(24),
    height: scale(24),
    borderRadius: scale(12),
    backgroundColor: colors.orange,
    alignItems: 'center',
    justifyContent: 'center',
  },
  exclamationText: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.lg,
    color: colors.white,
  },
  title: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.xl,
    color: colors.textDark,
    marginBottom: rspacing.md,
    textAlign: 'center',
  },
  message: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.md,
    color: colors.textLight,
    textAlign: 'center',
    lineHeight: scale(22),
    marginBottom: rspacing.xl,
  },
});
