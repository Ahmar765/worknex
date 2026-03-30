import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import RestrictedAccessScreen from './RestrictedAccessScreen';
import { colors, rspacing } from '../constants/theme';

export default function ProposalDetailScreen({ navigation, route }) {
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
          <Ionicons name="chevron-back" size={24} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Propuesta #{proposalId}</Text>
        <TouchableOpacity>
          <Ionicons name="ellipsis-vertical" size={24} color={colors.textDark} />
        </TouchableOpacity>
      </View>

      <View style={styles.placeholder}>
        <Text style={styles.placeholderText}>Contenido de la propuesta</Text>
      </View>

      <RestrictedAccessScreen
        visible={showRestricted}
        onVerify={handleVerify}
        onDismiss={handleDismiss}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: rspacing.screen,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.greyBorder,
  },
  headerTitle: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 18,
    color: colors.textDark,
    marginLeft: 16,
    flex: 1,
  },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 16,
    color: colors.textMuted,
  },
});
