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
import ActionButton from '../components/ActionButton';
import { colors, scale } from '../constants/theme';
import { useTranslation } from 'react-i18next';
import useResponsiveStyles from '../hooks/useResponsiveStyles';

const TAG_KEYS = ['punctual', 'kind', 'quality', 'professional'];

function createServiceFinishedStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  const columnMax = Math.min(layout.width - pad * 2, 600);
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: pad,
      paddingVertical: rs.md,
    },
    skipText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.primary,
    },
    scroll: { flex: 1 },
    scrollContent: {
      flexGrow: 1,
      alignItems: 'center',
      paddingBottom: scale(120),
    },
    scrollColumn: { width: '100%', maxWidth: columnMax, alignSelf: 'center', alignItems: 'center' },
    avatarWrap: { marginTop: rs.lg, marginBottom: rs.md },
    avatar: {
      width: scale(80),
      height: scale(80),
      borderRadius: scale(40),
      backgroundColor: colors.greyLight,
    },
    title: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.hero,
      color: colors.textDark,
      marginBottom: rs.md,
      textAlign: 'center',
    },
    question: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.lg,
      color: colors.textDark,
      marginBottom: rs.lg,
      textAlign: 'center',
    },
    starsRow: {
      flexDirection: 'row',
      gap: rs.sm,
      marginBottom: rs.sm,
    },
    starBtn: { padding: scale(4) },
    ratingLabel: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.lg,
      color: colors.primary,
      marginBottom: rs.xl,
    },
    sectionLabel: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textDark,
      alignSelf: 'stretch',
      marginBottom: rs.sm,
    },
    reviewInput: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.lg,
      color: colors.textDark,
      backgroundColor: colors.white,
      borderWidth: 1,
      borderColor: colors.greyBorder,
      borderRadius: scale(12),
      padding: rs.md,
      minHeight: scale(80),
      textAlignVertical: 'top',
      marginBottom: rs.lg,
      alignSelf: 'stretch',
    },
    tagsRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: rs.sm,
      justifyContent: 'center',
      alignSelf: 'stretch',
    },
    tag: {
      paddingHorizontal: rs.md,
      paddingVertical: rs.sm,
      borderRadius: scale(20),
      borderWidth: 1,
      borderColor: colors.greyBorder,
    },
    tagSelected: {
      backgroundColor: colors.primaryLightBg,
      borderColor: colors.primary,
    },
    tagText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.sm,
      color: colors.textDark,
    },
    tagTextSelected: {
      color: colors.primary,
    },
    footer: {
      padding: pad,
      paddingBottom: scale(32),
      backgroundColor: colors.white,
      borderTopWidth: 1,
      borderTopColor: colors.greyBorder,
    },
  });
}

export default function ServiceFinishedScreen({ navigation, route }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createServiceFinishedStyles);
  const [rating, setRating] = useState(4);
  const [review, setReview] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const providerName = route?.params?.providerName || t('serviceFinished.defaultProvider');

  const toggleTag = (tagKey) => {
    setSelectedTags((prev) =>
      prev.includes(tagKey) ? prev.filter((x) => x !== tagKey) : [...prev, tagKey]
    );
  };

  const handleSubmit = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={scale(24)} color={colors.textDark} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.skipText}>{t('serviceFinished.skip')}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.scrollColumn}>
          <View style={styles.avatarWrap}>
            <View style={styles.avatar} />
          </View>

          <Text style={styles.title}>{t('serviceFinished.title')}</Text>
          <Text style={styles.question}>{t('serviceFinished.question', { name: providerName })}</Text>

          <View style={styles.starsRow}>
            {[1, 2, 3, 4, 5].map((star) => (
              <TouchableOpacity
                key={star}
                onPress={() => setRating(star)}
                style={styles.starBtn}
              >
                <Ionicons
                  name={star <= rating ? 'star' : 'star-outline'}
                  size={scale(36)}
                  color={colors.primary}
                />
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.ratingLabel}>{t(`serviceFinished.ratings.${rating}`)}</Text>

          <Text style={styles.sectionLabel}>{t('serviceFinished.reviewLabel')}</Text>
          <TextInput
            style={styles.reviewInput}
            value={review}
            onChangeText={setReview}
            placeholder={t('serviceFinished.reviewPlaceholder')}
            placeholderTextColor={colors.textMuted}
            multiline
            numberOfLines={3}
          />

          <View style={styles.tagsRow}>
            {TAG_KEYS.map((tagKey) => (
              <TouchableOpacity
                key={tagKey}
                style={[
                  styles.tag,
                  selectedTags.includes(tagKey) && styles.tagSelected,
                ]}
                onPress={() => toggleTag(tagKey)}
              >
                <Text
                  style={[
                    styles.tagText,
                    selectedTags.includes(tagKey) && styles.tagTextSelected,
                  ]}
                >
                  {t(`serviceFinished.tags.${tagKey}`)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <ActionButton
          title={t('serviceFinished.submit')}
          onPress={handleSubmit}
        />
      </View>
    </SafeAreaView>
  );
}
