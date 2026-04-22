import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import RestrictedAccessScreen from './RestrictedAccessScreen';
import { colors, scale } from '../constants/theme';
import useResponsiveStyles from '../hooks/useResponsiveStyles';

function createProposalDetailStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: pad,
      paddingVertical: rs.lg,
      borderBottomWidth: 1,
      borderBottomColor: colors.greyBorder,
    },
    headerTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.textDark,
      marginLeft: rs.md,
      flex: 1,
    },
    placeholder: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    placeholderText: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textMuted,
    },
  });
}

export default function ProposalDetailScreen({ navigation, route }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createProposalDetailStyles);
  const [showRestricted, setShowRestricted] = useState(true);
  const proposalId = route?.params?.proposalId || '2049';

  const handleVerify = () => {
    setShowRestricted(false);
    navigation.getParent()?.navigate?.('NaturalPersonVerification');
  };

  const handleDismiss = () => {
    setShowRestricted(false);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={scale(24)} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('proposalDetail.title', { id: proposalId })}</Text>
        <TouchableOpacity>
          <Ionicons name="ellipsis-vertical" size={scale(24)} color={colors.textDark} />
        </TouchableOpacity>
      </View>

      <View style={styles.placeholder}>
        <Text style={styles.placeholderText}>{t('proposalDetail.placeholder')}</Text>
      </View>

      <RestrictedAccessScreen
        visible={showRestricted}
        onVerify={handleVerify}
        onDismiss={handleDismiss}
      />
    </SafeAreaView>
  );
}
