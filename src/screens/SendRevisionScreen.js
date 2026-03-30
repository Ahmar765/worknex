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
import { colors, rspacing, rfonts, scale } from '../constants/theme';

export default function SendRevisionScreen({ navigation, route }) {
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
          <Ionicons name="chevron-back" size={24} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Enviar Revisión</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionTitle}>Propuesta Anterior</Text>
        <View style={styles.previousCard}>
          <View style={styles.previousHeader}>
            <TouchableOpacity style={styles.viewedBtn}>
              <Text style={styles.viewedBtnText}>Visto</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.placeholderBox}>
            <View style={styles.placeholderInner} />
          </View>
          <View style={styles.versionTag}>
            <Text style={styles.versionTagText}>Versión 1</Text>
          </View>
          <View style={styles.previousDetails}>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Presupuesto</Text>
              <Text style={styles.detailValue}>$500 USD</Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Entrega</Text>
              <Text style={styles.detailValue}>7 días</Text>
            </View>
          </View>
          <Text style={styles.previousMsgLabel}>Mensaje anterior</Text>
          <Text style={styles.previousMsg} numberOfLines={2}>
            "Hola, me interesa mucho el proyecto de rediseño. Tengo experiencia previa con
            marcas similares y puedo..."
          </Text>
        </View>

        <View style={styles.newVersionHeader}>
          <View style={styles.versionNumber}>
            <Text style={styles.versionNumberText}>2</Text>
          </View>
          <Text style={styles.newVersionTitle}>Detalles de la Nueva Versión</Text>
        </View>
        <View style={styles.inputsRow}>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Nuevo Presupuesto</Text>
            <TextInput
              style={styles.input}
              value={newBudget}
              onChangeText={setNewBudget}
              placeholder="0.00 USD"
              placeholderTextColor={colors.textMuted}
              keyboardType="decimal-pad"
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Nuevo Plazo</Text>
            <TextInput
              style={styles.input}
              value={newDays}
              onChangeText={setNewDays}
              placeholder="0 Días"
              placeholderTextColor={colors.textMuted}
              keyboardType="number-pad"
            />
          </View>
        </View>

        <View style={styles.revisionHeader}>
          <Text style={styles.sectionTitle}>Mensaje de Revisión</Text>
          <View style={styles.optionalTag}>
            <Text style={styles.optionalText}>Opcional</Text>
          </View>
        </View>
        <TextInput
          style={styles.textArea}
          value={revisionMessage}
          onChangeText={setRevisionMessage}
          placeholder="Explica brevemente los cambios en esta nueva versión (ej. Ajuste de precio por reducción de alcance...)"
          placeholderTextColor={colors.textMuted}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />

        <View style={styles.infoBox}>
          <Ionicons name="information-circle" size={scale(20)} color={colors.primary} />
          <Text style={styles.infoText}>
            Al enviar esta revisión, la versión anterior quedará archivada.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
          <Text style={styles.sendBtnText}>Enviar Revisión</Text>
          <Ionicons name="arrow-forward" size={scale(22)} color={colors.white} />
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
    marginLeft: rspacing.md,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: rspacing.screen, paddingBottom: scale(100) },
  sectionTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.lg,
    color: colors.textDark,
    marginTop: rspacing.xl,
    marginBottom: rspacing.md,
  },
  previousCard: {
    backgroundColor: colors.white,
    borderRadius: scale(16),
    padding: rspacing.lg,
    borderWidth: 1,
    borderColor: colors.greyBorder,
    marginBottom: rspacing.xl,
  },
  previousHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: rspacing.sm,
  },
  viewedBtn: {
    paddingHorizontal: rspacing.md,
    paddingVertical: rspacing.xs,
    backgroundColor: colors.primary,
    borderRadius: scale(8),
  },
  viewedBtnText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.sm,
    color: colors.white,
  },
  placeholderBox: {
    height: scale(120),
    backgroundColor: colors.greyBorder,
    borderRadius: scale(12),
    marginBottom: rspacing.md,
    overflow: 'hidden',
  },
  placeholderInner: {
    flex: 1,
    backgroundColor: colors.greyLight,
    margin: 8,
    borderRadius: 8,
  },
  versionTag: {
    alignSelf: 'flex-start',
    paddingHorizontal: rspacing.sm,
    paddingVertical: 2,
    backgroundColor: colors.primaryLightBg,
    borderRadius: scale(8),
    marginBottom: rspacing.md,
  },
  versionTagText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.xs,
    color: colors.primary,
  },
  previousDetails: {
    flexDirection: 'row',
    gap: rspacing.xl,
    marginBottom: rspacing.md,
  },
  detailItem: {},
  detailLabel: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.xs,
    color: colors.textMuted,
  },
  detailValue: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.textDark,
  },
  previousMsgLabel: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.xs,
    color: colors.textMuted,
    marginBottom: 4,
  },
  previousMsg: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textLight,
    fontStyle: 'italic',
  },
  newVersionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: rspacing.md,
    marginBottom: rspacing.md,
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
    fontSize: rfonts.md,
    color: colors.white,
  },
  newVersionTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.lg,
    color: colors.textDark,
  },
  inputsRow: {
    flexDirection: 'row',
    gap: rspacing.md,
    marginBottom: rspacing.xl,
  },
  inputGroup: { flex: 1 },
  inputLabel: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textDark,
    marginBottom: rspacing.xs,
  },
  input: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.md,
    color: colors.textDark,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.greyBorder,
    borderRadius: scale(12),
    paddingHorizontal: rspacing.md,
    paddingVertical: rspacing.sm,
  },
  revisionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: rspacing.sm,
  },
  optionalTag: {
    paddingHorizontal: rspacing.sm,
    paddingVertical: 2,
    backgroundColor: colors.primaryLightBg,
    borderRadius: scale(8),
  },
  optionalText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.xs,
    color: colors.primary,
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
    minHeight: scale(100),
    marginBottom: rspacing.lg,
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: rspacing.sm,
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
  sendBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: rspacing.sm,
    paddingVertical: rspacing.md,
    backgroundColor: colors.primary,
    borderRadius: scale(12),
    minHeight: scale(52),
  },
  sendBtnText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.lg,
    color: colors.white,
  },
});
