import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DashboardTabs from './DashboardTabs';
import ServiceCategoriesScreen from '../screens/ServiceCategoriesScreen';
import ServiceCategoryDetailScreen from '../screens/ServiceCategoryDetailScreen';
import LegalServicesScreen from '../screens/LegalServicesScreen';
import NewPublicationScreen from '../screens/NewPublicationScreen';
import ScopeAndDeadlinesScreen from '../screens/ScopeAndDeadlinesScreen';
import RequestSummaryScreen from '../screens/RequestSummaryScreen';
import RequestSuccessScreen from '../screens/RequestSuccessScreen';
import ProposalDetailScreen from '../screens/ProposalDetailScreen';
import EditProfileScreen from '../screens/EditProfileScreen';
import OpportunitiesFeedScreen from '../screens/OpportunitiesFeedScreen';
import SolutionDetailScreen from '../screens/SolutionDetailScreen';
import SendProposalScreen from '../screens/SendProposalScreen';
import MyProposalsScreen from '../screens/MyProposalsScreen';
import EditProposalScreen from '../screens/EditProposalScreen';
import SendRevisionScreen from '../screens/SendRevisionScreen';
import ProposalSentScreen from '../screens/ProposalSentScreen';
import SubscriptionScreen from '../screens/SubscriptionScreen';
import MessageInboxScreen from '../screens/MessageInboxScreen';
import FilterMessagesScreen from '../screens/FilterMessagesScreen';
import MessageSecurityScreen from '../screens/MessageSecurityScreen';
import ProjectSummaryScreen from '../screens/ProjectSummaryScreen';
import ServiceOrderScreen from '../screens/ServiceOrderScreen';
import ReportProblemScreen from '../screens/ReportProblemScreen';
import ReportDetailsScreen from '../screens/ReportDetailsScreen';
import ReportReceivedScreen from '../screens/ReportReceivedScreen';
import ServiceFinishedScreen from '../screens/ServiceFinishedScreen';
import DisclaimerModalScreen from '../screens/DisclaimerModalScreen';
import StorageScreen from '../screens/StorageScreen';
import ConfirmPurchaseScreen from '../screens/ConfirmPurchaseScreen';
import PaymentReceiptScreen from '../screens/PaymentReceiptScreen';

const Stack = createNativeStackNavigator();

export default function DashboardStack({ route }) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="DashboardTabs" component={DashboardTabs} initialParams={route?.params} />
      <Stack.Screen name="ServiceCategories" component={ServiceCategoriesScreen} />
      <Stack.Screen name="ServiceCategoryDetail" component={ServiceCategoryDetailScreen} />
      <Stack.Screen name="LegalServices" component={LegalServicesScreen} />
      <Stack.Screen name="NewPublication" component={NewPublicationScreen} />
      <Stack.Screen name="ScopeAndDeadlines" component={ScopeAndDeadlinesScreen} />
      <Stack.Screen name="RequestSummary" component={RequestSummaryScreen} />
      <Stack.Screen name="RequestSuccess" component={RequestSuccessScreen} />
      <Stack.Screen name="ProposalDetail" component={ProposalDetailScreen} />
      <Stack.Screen name="EditProfile" component={EditProfileScreen} />
      <Stack.Screen name="OpportunitiesFeed" component={OpportunitiesFeedScreen} />
      <Stack.Screen name="SolutionDetail" component={SolutionDetailScreen} />
      <Stack.Screen name="SendProposal" component={SendProposalScreen} />
      <Stack.Screen name="MyProposals" component={MyProposalsScreen} />
      <Stack.Screen name="EditProposal" component={EditProposalScreen} />
      <Stack.Screen name="SendRevision" component={SendRevisionScreen} />
      <Stack.Screen name="ProposalSent" component={ProposalSentScreen} />
      <Stack.Screen name="Subscription" component={SubscriptionScreen} />
      <Stack.Screen name="MessageInbox" component={MessageInboxScreen} />
      <Stack.Screen name="FilterMessages" component={FilterMessagesScreen} />
      <Stack.Screen
        name="ProjectSummary"
        component={ProjectSummaryScreen}
        options={{ presentation: 'transparentModal' }}
      />
      <Stack.Screen name="MessageSecurity" component={MessageSecurityScreen} />
      <Stack.Screen name="ServiceOrder" component={ServiceOrderScreen} />
      <Stack.Screen name="ReportProblem" component={ReportProblemScreen} />
      <Stack.Screen name="ReportDetails" component={ReportDetailsScreen} />
      <Stack.Screen name="ReportReceived" component={ReportReceivedScreen} />
      <Stack.Screen name="ServiceFinished" component={ServiceFinishedScreen} />
      <Stack.Screen
        name="DisclaimerModal"
        component={DisclaimerModalScreen}
        options={{ presentation: 'transparentModal' }}
      />
      <Stack.Screen name="Storage" component={StorageScreen} />
      <Stack.Screen name="ConfirmPurchase" component={ConfirmPurchaseScreen} />
      <Stack.Screen
        name="PaymentReceipt"
        component={PaymentReceiptScreen}
        options={{ presentation: 'modal' }}
      />
    </Stack.Navigator>
  );
}
