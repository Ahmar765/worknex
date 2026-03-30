import React from 'react';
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
import { colors, rfonts } from '../constants/theme';

const Tab = createBottomTabNavigator();

const tabBarOptions = {
  tabBarActiveTintColor: colors.primary,
  tabBarInactiveTintColor: colors.textMuted,
  tabBarLabelStyle: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.sm,
  },
  tabBarStyle: {
    borderTopColor: colors.greyBorder,
    paddingTop: 8,
  },
};

const providerTabs = [
  { name: 'Home', component: ProviderDashboardScreen, icon: 'home', label: 'Inicio' },
  { name: 'Opportunities', component: OpportunitiesFeedScreen, icon: 'document-text-outline', label: 'Ofertas' },
  { name: 'Messages', component: MessageInboxScreen, icon: 'chatbubble', label: 'Mensajes' },
  { name: 'Profile', component: MyAccountScreen, icon: 'person', label: 'Perfil' },
];

const clientTabs = [
  { name: 'Home', component: ClientDashboardScreen, icon: 'home', label: 'Inicio' },
  { name: 'Explorar', component: TemplatesScreen, icon: 'document-text-outline', label: 'Explorar' },
  { name: 'Biblioteca', component: MyLibraryScreen, icon: 'library', label: 'Biblioteca' },
  { name: 'Messages', component: MessageInboxScreen, icon: 'chatbubble', label: 'Mensajes' },
  { name: 'Profile', component: MyAccountScreen, icon: 'person', label: 'Perfil' },
];

export default function DashboardTabs({ route }) {
  const mode = route?.params?.mode || 'client';
  const isProvider = mode === 'provider';
  const tabs = isProvider ? providerTabs : clientTabs;

  return (
    <Tab.Navigator screenOptions={tabBarOptions}>
      {tabs.map((tab) => (
        <Tab.Screen
          key={tab.name}
          name={tab.name}
          component={tab.component}
          initialParams={tab.initialParams}
          options={{
            headerShown: false,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name={tab.icon} size={size} color={color} />
            ),
            tabBarLabel: tab.label,
          }}
        />
      ))}
    </Tab.Navigator>
  );
}
