import React, { useState, useRef, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Logo from '../components/Logo';
import PaginationDots from '../components/PaginationDots';
import ActionButton from '../components/ActionButton';
import { colors, scale } from '../constants/theme';
import useResponsiveStyles from '../hooks/useResponsiveStyles';

function createOnboardingStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  const columnMax = Math.min(layout.width - pad * 2, 600);
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: pad,
      paddingVertical: rs.md,
    },
    headerSide: {
      width: scale(40),
      alignItems: 'flex-start',
    },
    headerCenter: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    skipText: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.lg,
      color: colors.primary,
    },
    slidesList: {
      flex: 1,
    },
    slide: {
      flex: 1,
      paddingTop: rs.md,
    },
    slideInner: {
      width: '100%',
      maxWidth: columnMax,
      alignSelf: 'center',
      paddingHorizontal: pad,
      flex: 1,
    },
    logoWrapper: {
      alignItems: 'center',
      marginBottom: rs.lg,
    },
    logoCard: {
      backgroundColor: colors.logoCardBg,
      borderRadius: scale(20),
      padding: rs.md,
      alignItems: 'center',
      justifyContent: 'center',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: scale(4) },
      shadowOpacity: 0.08,
      shadowRadius: scale(12),
      elevation: 4,
    },
    logoCircle: {
      alignSelf: 'center',
      width: '100%',
      maxWidth: scale(286),
      minHeight: scale(108),
      borderRadius: scale(16),
      backgroundColor: colors.white,
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: rs.md,
      paddingHorizontal: rs.sm,
      borderWidth: 1,
      borderColor: colors.greyBorder,
    },
    headerLogoSide: {
      flex: 1,
      alignItems: 'flex-start',
      justifyContent: 'center',
    },
    headerSkipWrap: {
      paddingVertical: rs.xs,
      paddingLeft: rs.sm,
    },
    iconWrapper: {
      alignItems: 'center',
      marginBottom: rs.lg,
    },
    concentricRings: {
      position: 'relative',
      alignItems: 'center',
      justifyContent: 'center',
    },
    ring: {
      position: 'absolute',
      borderRadius: 999,
      borderWidth: 1,
      borderColor: colors.primaryLight,
      opacity: 0.5,
    },
    ringOuter: {
      width: scale(160),
      height: scale(160),
    },
    ringMiddle: {
      width: scale(142),
      height: scale(142),
      opacity: 0.3,
    },
    iconCircle: {
      width: scale(122),
      height: scale(122),
      borderRadius: scale(61),
      backgroundColor: colors.white,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: colors.greyBorder,
    },
    shieldContainer: {
      position: 'relative',
    },
    shieldOuter: {
      width: scale(86),
      height: scale(86),
      borderRadius: scale(14),
      backgroundColor: colors.primaryLightBg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    checkBadge: {
      position: 'absolute',
      top: scale(-4),
      right: scale(-4),
    },
    folderContainer: {
      position: 'relative',
    },
    docBadge: {
      position: 'absolute',
      bottom: rs.sm,
      left: rs.sm,
      width: scale(42),
      height: scale(42),
      borderRadius: scale(8),
      backgroundColor: colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    title: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xxl,
      color: colors.textDark,
      marginBottom: rs.sm,
      lineHeight: scale(30),
    },
    titleHighlight: {
      color: colors.primary,
    },
    body: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textLight,
      lineHeight: scale(22),
    },
    subtext: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textMuted,
      marginTop: rs.sm + scale(4),
      textAlign: 'center',
    },
    footer: {
      paddingBottom: scale(24),
      alignItems: 'center',
    },
    footerInner: {
      width: '100%',
      maxWidth: columnMax,
      paddingHorizontal: pad,
    },
    button: {
      width: '100%',
    },
    loginLink: {
      marginTop: rs.md,
      alignItems: 'center',
    },
    loginText: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textLight,
    },
  });
}

function SlideContent({ slide, styles }) {
  if (slide.type === 'logo') {
    return (
      <View style={styles.logoWrapper}>
        <View style={styles.logoCard}>
          <View style={styles.logoCircle}>
            <Logo size="large" variant="spec" />
          </View>
        </View>
      </View>
    );
  }
  if (slide.type === 'shield') {
    return (
      <View style={styles.iconWrapper}>
        <View style={styles.concentricRings}>
          <View style={[styles.ring, styles.ringOuter]} />
          <View style={[styles.ring, styles.ringMiddle]} />
          <View style={[styles.iconCircle, styles.shieldContainer]}>
            <View style={styles.shieldOuter}>
              <Ionicons name="shield-checkmark" size={scale(52)} color={colors.primary} />
            </View>
            <View style={styles.checkBadge}>
              <Ionicons name="checkmark-circle" size={scale(22)} color={colors.green} />
            </View>
          </View>
        </View>
      </View>
    );
  }
  if (slide.type === 'folder') {
    return (
      <View style={styles.iconWrapper}>
        <View style={styles.concentricRings}>
          <View style={[styles.ring, styles.ringOuter]} />
          <View style={[styles.ring, styles.ringMiddle]} />
          <View style={[styles.iconCircle, styles.folderContainer]}>
            <Ionicons name="folder" size={scale(60)} color={colors.primary} />
            <View style={styles.docBadge}>
              <Ionicons name="document-text-outline" size={scale(28)} color={colors.white} />
            </View>
            <View style={styles.checkBadge}>
              <Ionicons name="checkmark-circle" size={scale(22)} color={colors.green} />
            </View>
          </View>
        </View>
      </View>
    );
  }
  return null;
}

function SlideItem({ slide, slideWidth, styles }) {
  const isWelcomeScreen = slide.id === '2';
  return (
    <View style={[styles.slide, { width: slideWidth }]}>
      <View style={styles.slideInner}>
        <SlideContent slide={slide} styles={styles} />
        {isWelcomeScreen ? (
          <Text style={styles.title}>
            {slide.welcomePrefix}
            <Text style={styles.titleHighlight}>WORKNEX</Text>
          </Text>
        ) : (
          <Text style={styles.title}>{slide.title}</Text>
        )}
        <Text style={styles.body}>{slide.body}</Text>
        {slide.subtext && (
          <Text style={styles.subtext}>{slide.subtext}</Text>
        )}
      </View>
    </View>
  );
}

export default function OnboardingScreen({ navigation, onComplete }) {
  const { t } = useTranslation();
  const { styles, layout } = useResponsiveStyles(createOnboardingStyles);
  const slideWidth = layout.width;

  const SLIDES = useMemo(
    () => [
      {
        id: '1',
        type: 'logo',
        title: t('onboarding.slide1Title'),
        body: t('onboarding.slide1Body'),
        buttonText: t('onboarding.slide1Button'),
        showLoginLink: true,
      },
      {
        id: '2',
        type: 'logo',
        title: t('onboarding.slide2Title'),
        welcomePrefix: t('onboarding.welcomeHighlight'),
        body: t('onboarding.slide2Body'),
        buttonText: t('onboarding.slide2Button'),
      },
      {
        id: '3',
        type: 'shield',
        title: t('onboarding.slide3Title'),
        body: t('onboarding.slide3Body'),
        subtext: t('onboarding.slide3Sub'),
        buttonText: t('onboarding.slide3Button'),
      },
      {
        id: '4',
        type: 'folder',
        title: t('onboarding.slide4Title'),
        body: t('onboarding.slide4Body'),
        buttonText: t('onboarding.slide4Button'),
        showBackButton: true,
      },
    ],
    [t],
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);
  const currentSlide = SLIDES[currentIndex];

  const finishOnboarding = () => {
    onComplete?.();
    navigation.replace('RoleSelection');
  };

  const handleNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
      setCurrentIndex(currentIndex + 1);
    } else {
      finishOnboarding();
    }
  };

  const handleSkip = () => {
    finishOnboarding();
  };

  const handleLogin = () => {
    onComplete?.();
    navigation.replace('Login');
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex - 1,
        animated: true,
      });
      setCurrentIndex(currentIndex - 1);
    }
  };

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50,
  }).current;

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.header}>
        {currentSlide?.showBackButton ? (
          <>
            <TouchableOpacity style={styles.headerSide} onPress={handleBack}>
              <Ionicons name="chevron-back" size={scale(24)} color={colors.textDark} />
            </TouchableOpacity>
            <View style={styles.headerCenter}>
              <Logo size="small" variant="spec" />
            </View>
            <View style={styles.headerSide} />
          </>
        ) : (
          <>
            <View style={styles.headerLogoSide}>
              <Logo size="small" variant="spec" />
            </View>
            <TouchableOpacity style={styles.headerSkipWrap} onPress={handleSkip}>
              <Text style={styles.skipText}>
                {currentIndex === 0 ? t('onboarding.skipFirst') : t('onboarding.skipOther')}
              </Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      <FlatList
        ref={flatListRef}
        data={SLIDES}
        renderItem={({ item }) => (
          <SlideItem slide={item} slideWidth={slideWidth} styles={styles} />
        )}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        style={styles.slidesList}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        getItemLayout={(_, index) => ({
          length: slideWidth,
          offset: slideWidth * index,
          index,
        })}
      />

      <View style={styles.footer}>
        <View style={styles.footerInner}>
          <PaginationDots total={SLIDES.length} activeIndex={currentIndex} />
          <ActionButton
            title={currentSlide?.buttonText}
            onPress={handleNext}
            style={styles.button}
          />
          {currentSlide?.showLoginLink && (
            <TouchableOpacity style={styles.loginLink} onPress={handleLogin}>
              <Text style={styles.loginText}>{t('onboarding.loginPrompt')}</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}
