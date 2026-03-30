import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, rspacing, rfonts, scale } from '../constants/theme';

export default function ReportReceivedScreen({ navigation, route }) {
  const projectName = route?.params?.projectName || 'Diseño de Logotipo Corporativo';

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerSpacer} />
        <TouchableOpacity onPress={() => navigation.navigate('ServiceOrder')}>
          <Ionicons name="close" size={24} color={colors.textDark} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.iconWrap}>
          <Ionicons name="document-text" size={64} color={colors.orange} />
          <View style={styles.exclamationBadge}>
            <Text style={styles.exclamationText}>!</Text>
          </View>
        </View>

        <Text style={styles.title}>Reporte recibido</Text>
        <Text style={styles.message}>
          Hemos registrado tu reporte para el proyecto "{projectName}".
        </Text>
        <Text style={styles.subMessage}>
          Nuestro equipo de soporte revisará la información y se pondrá en contacto
          contigo en un plazo de 24-48 horas hábiles.
        </Text>

        <View style={styles.recommendationBox}>
          <Ionicons name="bulb" size={24} color={colors.orange} />
          <View style={styles.recommendationContent}>
            <Text style={styles.recommendationTitle}>Recomendación importante</Text>
            <Text style={styles.recommendationText}>
              Te recomendamos no tomar acciones unilaterales y mantener la
              comunicación dentro de WORKNEX para proteger tu acuerdo.
            </Text>
          </View>
        </View>

        <TouchableOpacity style={styles.helpLink}>
          <Ionicons name="help-circle-outline" size={22} color={colors.primary} />
          <Text style={styles.helpLinkText}>¿Cómo funciona el proceso de disputas?</Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => navigation.navigate('ServiceOrder')}
        >
          <Text style={styles.primaryBtnText}>Volver a la Orden de Servicio</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryBtn}>
          <Text style={styles.secondaryBtnText}>Ir al Centro de Ayuda</Text>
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
    justifyContent: 'flex-end',
    paddingHorizontal: rspacing.screen,
    paddingVertical: rspacing.md,
  },
  headerSpacer: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: rspacing.screen,
    paddingBottom: scale(120),
    alignItems: 'center',
  },
  iconWrap: {
    position: 'relative',
    marginTop: rspacing.xl,
    marginBottom: rspacing.lg,
  },
  exclamationBadge: {
    position: 'absolute',
    bottom: -4,
    right: -8,
    width: scale(28),
    height: scale(28),
    borderRadius: scale(14),
    backgroundColor: colors.orange,
    alignItems: 'center',
    justifyContent: 'center',
  },
  exclamationText: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.xl,
    color: colors.white,
  },
  title: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.hero,
    color: colors.textDark,
    marginBottom: rspacing.md,
    textAlign: 'center',
  },
  message: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.lg,
    color: colors.textDark,
    textAlign: 'center',
    marginBottom: rspacing.md,
    lineHeight: scale(24),
  },
  subMessage: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.md,
    color: colors.textLight,
    textAlign: 'center',
    marginBottom: rspacing.xl,
    lineHeight: scale(22),
  },
  recommendationBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: rspacing.md,
    padding: rspacing.lg,
    backgroundColor: '#FEF3C7',
    borderRadius: scale(12),
    marginBottom: rspacing.xl,
    width: '100%',
  },
  recommendationContent: { flex: 1 },
  recommendationTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.md,
    color: colors.textDark,
    marginBottom: rspacing.sm,
  },
  recommendationText: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textDark,
    lineHeight: scale(20),
  },
  helpLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: rspacing.sm,
  },
  helpLinkText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.primary,
  },
  footer: {
    padding: rspacing.screen,
    paddingBottom: scale(32),
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.greyBorder,
  },
  primaryBtn: {
    backgroundColor: colors.orange,
    borderRadius: scale(12),
    paddingVertical: rspacing.md,
    alignItems: 'center',
    marginBottom: rspacing.md,
  },
  primaryBtnText: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.lg,
    color: colors.white,
  },
  secondaryBtn: {
    alignItems: 'center',
    paddingVertical: rspacing.sm,
  },
  secondaryBtnText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.primary,
  },
});
