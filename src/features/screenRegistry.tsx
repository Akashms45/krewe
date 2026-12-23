import { type ScreenPath } from '@/constants';

import {
  BlockedUsersScreen,
  DeleteAccountScreen,
  EditProfileScreen,
  HelpScreen,
  MyProfileScreen,
  ReportScreen,
  SettingsScreen,
} from './account';
import {
  ChooseScreen,
  LoginScreen,
  OnboardingScreen,
  OtpScreen,
  SplashScreen,
  WelcomeScreen,
} from './auth';
import {
  ChatScreen,
  ContentDetailScreen,
  EnquiryScreen,
  ReviewScreen,
  SavedScreen,
} from './connect';
import {
  CategoriesScreen,
  CreatorProfileScreen,
  FiltersScreen,
  HomeFeedScreen,
  SearchScreen,
} from './discovery';
import { LiveScreen, PreviewProfileScreen, SetupScreen } from './onboarding';
import { AllScreensMap, SystemStateScreen } from './system';
import {
  DashboardScreen,
  InboxScreen,
  MyContentScreen,
  NotificationsScreen,
  UploadScreen,
} from './workspace';

export function renderScreen(screen: ScreenPath) {
  switch (screen) {
    // 01 · Auth & Start
    case 'splash':
      return <SplashScreen />;
    case 'onboarding-1':
    case 'onboarding-2':
    case 'onboarding-3':
      return <OnboardingScreen id={screen} />;
    case 'welcome':
      return <WelcomeScreen />;
    case 'login':
      return <LoginScreen />;
    case 'otp':
      return <OtpScreen />;
    case 'choose':
      return <ChooseScreen />;

    // 02 · Creator Setup
    case 'setup-basic':
    case 'setup-type':
    case 'setup-niche':
    case 'setup-portfolio':
      return <SetupScreen step={screen} />;
    case 'setup-preview':
      return <PreviewProfileScreen />;
    case 'live':
      return <LiveScreen />;

    // 03 · Discovery
    case 'home':
      return <HomeFeedScreen />;
    case 'categories':
      return <CategoriesScreen />;
    case 'search':
      return <SearchScreen />;
    case 'filters':
      return <FiltersScreen />;
    case 'creator':
      return <CreatorProfileScreen />;

    // 04 · Connect
    case 'content':
      return <ContentDetailScreen />;
    case 'enquiry':
      return <EnquiryScreen />;
    case 'chat':
      return <ChatScreen />;
    case 'saved':
      return <SavedScreen />;
    case 'review':
      return <ReviewScreen />;

    // 05 · Workspace (My Space)
    case 'dashboard':
      return <DashboardScreen />;
    case 'upload':
      return <UploadScreen />;
    case 'my-content':
      return <MyContentScreen />;
    case 'inbox':
      return <InboxScreen />;
    case 'notifications':
      return <NotificationsScreen />;

    // 06 · Account
    case 'my-profile':
      return <MyProfileScreen />;
    case 'edit-profile':
      return <EditProfileScreen />;
    case 'settings':
      return <SettingsScreen />;
    case 'help':
      return <HelpScreen />;
    case 'blocked':
      return <BlockedUsersScreen />;
    case 'report':
      return <ReportScreen />;
    case 'delete':
      return <DeleteAccountScreen />;

    // 07 · System states & map
    case 'all-screens':
      return <AllScreensMap />;
    case 'empty':
    case 'loading':
    case 'error':
    case 'offline':
      return <SystemStateScreen type={screen} />;
  }
}
