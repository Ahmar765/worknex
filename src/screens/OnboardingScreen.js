import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Logo from '../components/Logo';
import PaginationDots from '../components/PaginationDots';
import ActionButton from '../components/ActionButton';
import { colors, rspacing, rfonts, scale } from '../constants/theme';


const SLIDES = [
  {
    id: '1',
    type: 'logo',
    title: 'Conecta necesidades con soluciones profesionales.',
    body: 'Individuos y empresas se conectan en WORKNEX para solicitar, ofrecer y gestionar servicios especializados, productos y soluciones profesionales, todo en un solo lugar.',
    buttonText: 'Comenzar',
    showLoginLink: true,
  },
  {
    id: '2',
    type: 'logo',
    title: 'Bienvenido a WORKNEX',
    body: 'La plataforma todo en uno donde personas y empresas se conectan para solicitar, ofrecer y gestionar soluciones profesionales, financieras y empresariales.',
    buttonText: 'Siguiente →',
  },
  {
    id: '3',
    type: 'shield',
    title: 'Seguridad y Transparencia',
    body: 'Verificamos identidades, proyectos y transacciones para garantizar un entorno confiable y transparente para todos en WORKNEX.',
    subtext: 'WORKNEX Marketplace',
    buttonText: 'Siguiente',
  },
  {
    id: '4',
    type: 'folder',
    title: 'Gestión Documental',
    body: 'Accede a plantillas legales y documentos de referencia para apoyar tu actividad profesional o empresarial.',
    buttonText: 'Empezar >',
    showBackButton: true,
  },
];

function SlideContent({ slide }) {
  if (slide.type === 'logo') {
    return (
      <View style={styles.logoWrapper}>
        <View style={styles.logoCard}>
          <View style={styles.logoCircle}>
            <Logo size="medium" />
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
              <Ionicons name="shield-checkmark" size={64} color={colors.primary} />
            </View>
            <View style={styles.checkBadge}>
              <Ionicons name="checkmark-circle" size={24} color={colors.green} />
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
            <Ionicons name="folder" size={72} color={colors.primary} />
            <View style={styles.docBadge}>
              <Ionicons name="document-text-outline" size={32} color={colors.white} />
            </View>
            <View style={styles.checkBadge}>
              <Ionicons name="checkmark-circle" size={24} color={colors.green} />
            </View>
          </View>
        </View>
      </View>
    );
  }
  return null;
}

function SlideItem({ slide, slideWidth }) {
  const isWelcomeScreen = slide.id === '2';
  return (
    <View style={[styles.slide, { width: slideWidth }]}>
      <SlideContent slide={slide} />
      {isWelcomeScreen ? (
        <Text style={styles.title}>
          Bienvenido a <Text style={styles.titleHighlight}>WORKNEX</Text>
        </Text>
      ) : (
        <Text style={styles.title}>{slide.title}</Text>
      )}
      <Text style={styles.body}>{slide.body}</Text>
      {slide.subtext && (
        <Text style={styles.subtext}>{slide.subtext}</Text>
      )}
    </View>
  );
}

export default function OnboardingScreen({ navigation, onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);
  const { width } = useWindowDimensions();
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
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        {currentSlide?.showBackButton ? (
          <>
            <TouchableOpacity style={styles.headerSide} onPress={handleBack}>
              <Ionicons name="chevron-back" size={24} color={colors.textDark} />
            </TouchableOpacity>
            <View style={styles.headerCenter}>
              <Text style={styles.backText}>WORKNEX</Text>
            </View>
            <View style={styles.headerSide} />
          </>
        ) : (
          <>
            <View style={[styles.headerSide, styles.headerSideFlex]} />
            <TouchableOpacity onPress={handleSkip}>
              <Text style={styles.skipText}>
                {currentIndex === 0 ? 'Saltar' : 'Omitir'}
              </Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      {/* Slides */}
      <FlatList
        ref={flatListRef}
        data={SLIDES}
        renderItem={({ item }) => <SlideItem slide={item} slideWidth={width} />}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        style={styles.slidesList}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        getItemLayout={(_, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
      />

      {/* Footer */}
      <View style={styles.footer}>
        <PaginationDots total={SLIDES.length} activeIndex={currentIndex} />
        <ActionButton
          title={currentSlide?.buttonText}
          onPress={handleNext}
          style={styles.button}
        />
        {currentSlide?.showLoginLink && (
          <TouchableOpacity style={styles.loginLink} onPress={handleLogin}>
            <Text style={styles.loginText}>
              Ya tienes una cuenta? Inicia sesión
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: rspacing.screen,
    paddingVertical: 16,
  },
  headerSide: {
    width: 40,
    alignItems: 'flex-start',
  },
  headerSideFlex: {
    flex: 1,
    width: undefined,
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.lg,
    color: colors.primary,
  },
  skipText: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.lg,
    color: colors.primary,
  },
  slidesList: {
    flex: 1,
  },
  slide: {
    flex: 1,
    paddingHorizontal: 32,
    paddingTop: 24,
  },
  logoWrapper: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logoCard: {
    backgroundColor: colors.logoCardBg,
    borderRadius: 24,
    padding: rspacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  logoCircle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapper: {
    alignItems: 'center',
    marginBottom: 32,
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
    width: 180,
    height: 180,
  },
  ringMiddle: {
    width: 160,
    height: 160,
    opacity: 0.3,
  },
  iconCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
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
    width: 100,
    height: 100,
    borderRadius: scale(16),
    backgroundColor: colors.primaryLightBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
  },
  folderContainer: {
    position: 'relative',
  },
  docBadge: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 24,
    color: colors.textDark,
    marginBottom: 16,
    lineHeight: 32,
  },
  titleHighlight: {
    color: colors.primary,
  },
  body: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.lg,
    color: colors.textLight,
    lineHeight: 24,
  },
  subtext: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.md,
    color: colors.textMuted,
    marginTop: 12,
    textAlign: 'center',
  },
  footer: {
    paddingHorizontal: 32,
    paddingBottom: 40,
  },
  button: {
    width: '100%',
  },
  loginLink: {
    marginTop: rspacing.lg,
    alignItems: 'center',
  },
  loginText: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.md,
    color: colors.textLight,
  },
});
