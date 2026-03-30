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

export default function ProposalSentScreen({ navigation }) {
  const handleMyProposals = () => {
    navigation.navigate('MyProposals');
  };

  const handleOpportunities = () => {
    navigation.navigate('OpportunitiesFeed');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.iconWrapper}>
          <View style={styles.iconOuter}>
            <View style={styles.iconInner}>
              <Ionicons name="paper-plane" size={scale(48)} color={colors.white} />
            </View>
          </View>
        </View>
        <Text style={styles.title}>¡Propuesta Enviada!</Text>
        <Text style={styles.subtitle}>
          Tu solución profesional ha sido enviada correctamente al cliente.
        </Text>

        <View style={styles.infoBox}>
          <Ionicons name="information-circle" size={scale(24)} color={colors.primary} />
          <Text style={styles.infoText}>
            Recuerda que los términos finales y los pagos se acuerdan directamente entre
            las partes. WORKNEX facilita la conexión y el registro del acuerdo.
          </Text>
        </View>

        <TouchableOpacity style={styles.primaryBtn} onPress={handleMyProposals}>
          <Text style={styles.primaryBtnText}>Ir a Mis Propuestas</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryBtn} onPress={handleOpportunities}>
          <Text style={styles.secondaryBtnText}>Volver a Oportunidades</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: rspacing.screen,
    paddingTop: scale(60),
    paddingBottom: scale(60),
    alignItems: 'center',
  },
  iconWrapper: {
    marginBottom: rspacing.xl,
  },
  iconOuter: {
    width: scale(120),
    height: scale(120),
    borderRadius: scale(60),
    backgroundColor: colors.greyBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconInner: {
    width: scale(80),
    height: scale(80),
    borderRadius: scale(40),
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.xxl,
    color: colors.textDark,
    textAlign: 'center',
    marginBottom: rspacing.sm,
  },
  subtitle: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.md,
    color: colors.textLight,
    textAlign: 'center',
    marginBottom: rspacing.xl,
    paddingHorizontal: rspacing.lg,
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: rspacing.sm,
    marginBottom: rspacing.xl,
    padding: rspacing.lg,
    backgroundColor: colors.primaryLightBg,
    borderRadius: scale(12),
  },
  infoText: {
    flex: 1,
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.sm,
    color: colors.textDark,
    lineHeight: scale(20),
  },
  primaryBtn: {
    width: '100%',
    paddingVertical: rspacing.md,
    backgroundColor: colors.primary,
    borderRadius: scale(12),
    alignItems: 'center',
    marginBottom: rspacing.md,
    minHeight: scale(52),
  },
  primaryBtnText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.lg,
    color: colors.white,
  },
  secondaryBtn: {
    paddingVertical: rspacing.sm,
  },
  secondaryBtnText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.primary,
  },
});
