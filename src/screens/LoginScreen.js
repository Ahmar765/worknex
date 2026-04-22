import React, { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ActionButton from '../components/ActionButton';
import Logo from '../components/Logo';
import LanguageHeaderButton from '../components/LanguageHeaderButton';
import ScreenBackground from '../components/ScreenBackground';
import useResponsiveLayout from '../hooks/useResponsiveLayout';
import { colors, scale, shadows } from '../constants/theme';

function createStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  return StyleSheet.create({
    safe: {
      flex: 1,
      backgroundColor: colors.gradientBottom,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: pad,
      paddingVertical: rs.md,
    },
    headerIconHit: {
      padding: scale(4),
      marginLeft: -scale(4),
    },
    headerRight: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: scale(10),
    },
    langInHeader: {
      marginRight: 0,
    },
    headerLogoCenter: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: scale(36),
    },
    helpLink: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.primary,
    },
    keyboardView: {
      flex: 1,
    },
    scrollContent: {
      paddingHorizontal: pad,
      paddingTop: rs.lg,
      paddingBottom: rs.xl,
      maxWidth: layout.isTablet ? layout.maxContentWidth + pad * 2 : undefined,
      alignSelf: 'center',
      width: '100%',
    },
    title: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: scale(26),
      color: colors.logoNavy,
      marginBottom: rs.sm,
      textAlign: 'center',
    },
    subtitle: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.lg,
      color: colors.textLight,
      marginBottom: rs.lg,
      textAlign: 'center',
      lineHeight: scale(24),
      paddingHorizontal: rs.sm,
    },
    formCard: {
      backgroundColor: colors.surface,
      borderRadius: scale(20),
      padding: rs.lg,
      marginBottom: rs.lg,
      borderWidth: 1,
      borderColor: 'rgba(0, 123, 255, 0.08)',
      ...shadows.card,
      maxWidth: layout.maxContentWidth,
      alignSelf: 'center',
      width: '100%',
    },
    inputGroup: {
      marginBottom: rs.lg,
    },
    label: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textDark,
      marginBottom: scale(8),
    },
    input: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.lg,
      color: colors.textDark,
      backgroundColor: colors.surfaceMuted,
      borderWidth: 1.5,
      borderColor: colors.greyBorder,
      borderRadius: scale(14),
      paddingHorizontal: rs.md,
      paddingVertical: scale(15),
      minHeight: scale(48),
    },
    continueButton: {
      width: '100%',
    },
    divider: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: rs.lg,
      maxWidth: layout.maxContentWidth,
      alignSelf: 'center',
      width: '100%',
    },
    dividerLine: {
      flex: 1,
      height: 1,
      backgroundColor: colors.greyBorder,
    },
    dividerText: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textMuted,
      marginHorizontal: rs.md,
    },
    socialButtons: {
      flexDirection: layout.isCompact ? 'column' : 'row',
      gap: scale(12),
      maxWidth: layout.maxContentWidth,
      alignSelf: 'center',
      width: '100%',
    },
    socialButton: {
      flex: layout.isCompact ? undefined : 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: scale(8),
      paddingVertical: scale(14),
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.greyBorder,
      borderRadius: scale(14),
      ...shadows.input,
      minHeight: scale(48),
    },
    socialButtonText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textDark,
    },
    footer: {
      padding: rs.lg,
      alignItems: 'center',
      paddingHorizontal: pad,
    },
    footerText: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textDark,
      textAlign: 'center',
    },
    registerLink: {
      fontFamily: 'Quicksand_600SemiBold',
      color: colors.primary,
    },
  });
}

export default function LoginScreen({ navigation }) {
  const { t } = useTranslation();
  const layout = useResponsiveLayout();
  const styles = useMemo(() => createStyles(layout), [layout.width, layout.height]);
  const [email, setEmail] = useState('');

  const handleContinue = () => {
    navigation.replace('Dashboard', { mode: 'client' });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenBackground>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerIconHit}>
            <Ionicons name="chevron-back" size={scale(24)} color={colors.logoNavy} />
          </TouchableOpacity>
          <View style={styles.headerLogoCenter}>
            <Logo size="small" variant="spec" />
          </View>
          <View style={styles.headerRight}>
            <LanguageHeaderButton style={styles.langInHeader} />
            <TouchableOpacity>
              <Text style={styles.helpLink}>{t('login.help')}</Text>
            </TouchableOpacity>
          </View>
        </View>

        <KeyboardAvoidingView
          style={styles.keyboardView}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <Text style={styles.title}>{t('login.title')}</Text>
            <Text style={styles.subtitle}>{t('login.subtitle')}</Text>

            <View style={styles.formCard}>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>{t('login.emailLabel')}</Text>
                <TextInput
                  style={styles.input}
                  placeholder={t('login.emailPlaceholder')}
                  placeholderTextColor={colors.textMuted}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>

              <ActionButton
                title={t('login.continue')}
                onPress={handleContinue}
                style={styles.continueButton}
              />
            </View>

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>{t('login.divider')}</Text>
              <View style={styles.dividerLine} />
            </View>

            <View style={styles.socialButtons}>
              <TouchableOpacity style={styles.socialButton} activeOpacity={0.85}>
                <Ionicons name="logo-google" size={scale(22)} color="#EA4335" />
                <Text style={styles.socialButtonText}>Google</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.socialButton} activeOpacity={0.85}>
                <Ionicons name="logo-apple" size={scale(22)} color={colors.textDark} />
                <Text style={styles.socialButtonText}>Apple</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              {t('login.noAccount')}{' '}
              <Text
                style={styles.registerLink}
                onPress={() => navigation.navigate('RegistrationIdentity', { role: 'request' })}
              >
                {t('login.register')}
              </Text>
            </Text>
          </View>
        </KeyboardAvoidingView>
      </ScreenBackground>
    </SafeAreaView>
  );
}
