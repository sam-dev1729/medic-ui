/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppShellLayout } from './components/AppShell';
import { AppProvider, useApp } from './context/AppContext';
import {
  InvoiceDiscountScreen,
  PackageDetailScreen,
  PackageLockedScreen,
  PaymentSuccessScreen,
} from './screens/CommerceScreens';
import {
  AncestryReportScreen,
  DiseaseRisksScreen,
  HealthReportScreen,
  TotalReportScreen,
} from './screens/HealthReportScreens';
import { FeaturesPackagesScreen, HomeScreen } from './screens/HomeAndFeaturesScreens';
import {
  LabExtractedScreen,
  LabTestsScreen,
  LabUploadConfirmScreen,
} from './screens/LabScreens';
import {
  BankAccountScreen,
  BlogArticleScreen,
  EditProfileScreen,
  NotificationDetailScreen,
  NotificationsScreen,
  PackageHistoryScreen,
  ProfileScreen,
  ReferralScreen,
  TransactionsScreen,
  WalletTopupScreen,
} from './screens/ProfileAndContentScreens';
import { PhoneLoginScreen, SplashScreen1, SplashScreen2 } from './screens/SplashAndAuthScreens';

const ScreenRouter: React.FC = () => {
  const { route } = useApp();

  const renderScreen = () => {
    switch (route) {
      case 'splash-1':
        return <SplashScreen1 />;
      case 'splash-2':
        return <SplashScreen2 />;
      case 'phone-login':
        return <PhoneLoginScreen />;
      case 'home':
        return <HomeScreen />;
      case 'features':
        return <FeaturesPackagesScreen />;
      case 'health-report':
        return <HealthReportScreen />;
      case 'ancestry-report':
        return <AncestryReportScreen />;
      case 'total-report':
        return <TotalReportScreen />;
      case 'disease-risks':
        return <DiseaseRisksScreen />;
      case 'profile':
        return <ProfileScreen />;
      case 'notifications':
        return <NotificationsScreen />;
      case 'notification-detail':
        return <NotificationDetailScreen />;
      case 'package-detail':
        return <PackageDetailScreen />;
      case 'invoice-discount':
        return <InvoiceDiscountScreen />;
      case 'payment-success':
        return <PaymentSuccessScreen />;
      case 'package-locked':
        return <PackageLockedScreen />;
      case 'blog-article':
        return <BlogArticleScreen />;
      case 'lab-tests':
        return <LabTestsScreen />;
      case 'lab-upload-confirm':
        return <LabUploadConfirmScreen />;
      case 'lab-extracted':
        return <LabExtractedScreen />;
      case 'edit-profile':
        return <EditProfileScreen />;
      case 'wallet-topup':
        return <WalletTopupScreen />;
      case 'referral':
        return <ReferralScreen />;
      case 'transactions':
        return <TransactionsScreen />;
      case 'package-history':
        return <PackageHistoryScreen />;
      case 'bank-account':
        return <BankAccountScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <div key={route} className="flex-1 flex flex-col animate-screen-enter">
      {renderScreen()}
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppShellLayout>
        <ScreenRouter />
      </AppShellLayout>
    </AppProvider>
  );
}
