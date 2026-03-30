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
import { colors, rspacing, rfonts, scale } from '../constants/theme';

const FEEDBACK_TAGS = ['Puntualidad', 'Amabilidad', 'Calidad', 'Profesionalismo'];
const RATING_LABELS = ['', 'Malo', 'Regular', 'Bueno', '¡Muy bueno!', 'Excelente'];

export default function ServiceFinishedScreen({ navigation, route }) {
  const [rating, setRating] = useState(4);
  const [review, setReview] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const providerName = route?.params?.providerName || 'Carlos';

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={24} color={colors.textDark} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.skipText}>Omitir</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.avatarWrap}>
          <View style={styles.avatar} />
        </View>

        <Text style={styles.title}>¡Servicio Finalizado!</Text>
        <Text style={styles.question}>
          ¿Cómo fue tu experiencia con {providerName}?
        </Text>

        <View style={styles.starsRow}>
          {[1, 2, 3, 4, 5].map((star) => (
            <TouchableOpacity
              key={star}
              onPress={() => setRating(star)}
              style={styles.starBtn}
            >
              <Ionicons
                name={star <= rating ? 'star' : 'star-outline'}
                size={36}
                color={colors.primary}
              />
            </TouchableOpacity>
          ))}
        </View>
        <Text style={styles.ratingLabel}>{RATING_LABELS[rating]}</Text>

        <Text style={styles.sectionLabel}>Tu reseña</Text>
        <TextInput
          style={styles.reviewInput}
          value={review}
          onChangeText={setReview}
          placeholder="Cuéntanos qué te gustó más del servicio..."
          placeholderTextColor={colors.textMuted}
          multiline
          numberOfLines={3}
        />

        <View style={styles.tagsRow}>
          {FEEDBACK_TAGS.map((tag) => (
            <TouchableOpacity
              key={tag}
              style={[
                styles.tag,
                selectedTags.includes(tag) && styles.tagSelected,
              ]}
              onPress={() => toggleTag(tag)}
            >
              <Text
                style={[
                  styles.tagText,
                  selectedTags.includes(tag) && styles.tagTextSelected,
                ]}
              >
                {tag}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <ActionButton
          title="Enviar Calificación →"
          onPress={handleSubmit}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: rspacing.screen,
    paddingVertical: rspacing.md,
  },
  skipText: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.primary,
  },
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: rspacing.screen,
    paddingBottom: scale(120),
    alignItems: 'center',
  },
  avatarWrap: { marginTop: rspacing.lg, marginBottom: rspacing.md },
  avatar: {
    width: scale(80),
    height: scale(80),
    borderRadius: scale(40),
    backgroundColor: colors.greyLight,
  },
  title: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: rfonts.hero,
    color: colors.textDark,
    marginBottom: rspacing.md,
    textAlign: 'center',
  },
  question: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.lg,
    color: colors.textDark,
    marginBottom: rspacing.lg,
    textAlign: 'center',
  },
  starsRow: {
    flexDirection: 'row',
    gap: rspacing.sm,
    marginBottom: rspacing.sm,
  },
  starBtn: { padding: 4 },
  ratingLabel: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.lg,
    color: colors.primary,
    marginBottom: rspacing.xl,
  },
  sectionLabel: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.md,
    color: colors.textDark,
    alignSelf: 'stretch',
    marginBottom: rspacing.sm,
  },
  reviewInput: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: rfonts.lg,
    color: colors.textDark,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.greyBorder,
    borderRadius: scale(12),
    padding: rspacing.md,
    minHeight: scale(80),
    textAlignVertical: 'top',
    marginBottom: rspacing.lg,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: rspacing.sm,
    justifyContent: 'center',
  },
  tag: {
    paddingHorizontal: rspacing.md,
    paddingVertical: rspacing.sm,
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
    fontSize: rfonts.sm,
    color: colors.textDark,
  },
  tagTextSelected: {
    color: colors.primary,
  },
  footer: {
    padding: rspacing.screen,
    paddingBottom: scale(32),
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.greyBorder,
  },
});
