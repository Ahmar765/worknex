import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import ProviderDashboardScreen from '../screens/ProviderDashboardScreen';
import ClientDashboardScreen from '../screens/ClientDashboardScreen';
import ServiceCategoriesScreen from '../screens/ServiceCategoriesScreen';
import MyAccountScreen from '../screens/MyAccountScreen';
import PlaceholderScreen from '../screens/PlaceholderScreen';
import OpportunitiesFeedScreen from '../screens/OpportunitiesFeedScreen';
import MessageInboxScreen from '../screens/MessageInboxScreen';
import TemplatesScreen from '../screens/TemplatesScreen';
import MyLibraryScreen from '../screens/MyLibraryScreen';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, scale } from '../constants/theme';
import LanguageHeaderButton from '../components/LanguageHeaderButton';
import useResponsiveLayout from '../hooks/useResponsiveLayout';

const Tab = createBottomTabNavigator();

const providerTabs = [
  { name: 'Home', component: ProviderDashboardScreen, icon: 'home', labelKey: 'tabs.home' },
  { name: 'Opportunities', component: OpportunitiesFeedScreen, icon: 'document-text-outline', labelKey: 'tabs.offers' },
  { name: 'Messages', component: MessageInboxScreen, icon: 'chatbubble', labelKey: 'tabs.messages' },
  { name: 'Profile', component: MyAccountScreen, icon: 'person', labelKey: 'tabs.profile' },
];

const clientTabs = [
  { name: 'Home', component: ClientDashboardScreen, icon: 'home', labelKey: 'tabs.home' },
  { name: 'Explorar', component: TemplatesScreen, icon: 'document-text-outline', labelKey: 'tabs.explore' },
  { name: 'Biblioteca', component: MyLibraryScreen, icon: 'library', labelKey: 'tabs.library' },
  { name: 'Messages', component: MessageInboxScreen, icon: 'chatbubble', labelKey: 'tabs.messages' },
  { name: 'Profile', component: MyAccountScreen, icon: 'person', labelKey: 'tabs.profile' },
];

export default function DashboardTabs({ route }) {
  const { t } = useTranslation();
  const layout = useResponsiveLayout();
  const insets = useSafeAreaInsets();
  const mode = route?.params?.mode || 'client';
  const isProvider = mode === 'provider';
  const tabs = isProvider ? providerTabs : clientTabs;

  const screenOptions = useMemo(() => {
    const bottomInset = Math.max(insets.bottom, 0);
    const tabBarPadBottom = bottomInset + scale(6);
    const tabBarBase = layout.isCompact ? scale(58) : scale(62);
    return {
      tabBarActiveTintColor: colors.primary,
      tabBarInactiveTintColor: colors.textMuted,
      tabBarShowLabel: true,
      tabBarLabelStyle: {
        fontFamily: 'Quicksand_600SemiBold',
        fontSize: layout.rfonts.sm,
        marginTop: -scale(2),
        paddingBottom: scale(2),
      },
      tabBarStyle: {
        borderTopColor: colors.greyBorder,
        paddingTop: scale(4),
        paddingBottom: tabBarPadBottom,
        minHeight: tabBarBase + tabBarPadBottom,
        height: tabBarBase + tabBarPadBottom,
      },
      tabBarItemStyle: {
        paddingVertical: 0,
      },
      headerShown: true,
      headerTitle: '',
      headerShadowVisible: false,
      headerStyle: {
        backgroundColor: colors.background,
      },
      headerRight: () => <LanguageHeaderButton />,
    };
  }, [layout.width, layout.height, layout.isCompact, layout.rfonts.sm, insets.bottom]);

  return (
    <Tab.Navigator screenOptions={screenOptions}>
      {tabs.map((tab) => (
        <Tab.Screen
          key={tab.name}
          name={tab.name}
          component={tab.component}
          initialParams={tab.initialParams}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name={tab.icon} size={size} color={color} />
            ),
            tabBarLabel: t(tab.labelKey),
            ...(tab.name === 'Messages' ||
            tab.name === 'Opportunities' ||
            tab.name === 'Explorar' ||
            tab.name === 'Home' ||
            tab.name === 'Biblioteca' ||
            tab.name === 'Profile'
              ? { headerShown: false }
              : {}),
          }}
        />
      ))}
    </Tab.Navigator>
  );
}
