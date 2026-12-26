import { type ImageProps } from 'expo-image';

export const ANANYA_IMAGE: ImageProps['source'] = require('../../assets/images/ananya-creator.png');

export interface CreatorItem {
  name: string;
  handle: string;
  niche: string;
  city: string;
  rate: string;
  color: string;
  initials: string;
}

export const creators: CreatorItem[] = [
  {
    name: 'Ananya Rao',
    handle: '@ananyamakes',
    niche: 'Fashion · UGC',
    city: 'Bengaluru',
    rate: '₹4,500',
    color: '#F0E7FF',
    initials: 'AR',
  },
  {
    name: 'Kabir Shah',
    handle: '@kabirframes',
    niche: 'Travel · Film',
    city: 'Mumbai',
    rate: '₹6,000',
    color: '#DFF5EC',
    initials: 'KS',
  },
  {
    name: 'Mira Iyer',
    handle: '@miratastes',
    niche: 'Food · Lifestyle',
    city: 'Chennai',
    rate: '₹3,500',
    color: '#FFF0CE',
    initials: 'MI',
  },
];

export const discoveryCategories = [
  { name: 'Fashion', count: '1,248 creators', color: '#EADDFF' },
  { name: 'Food', count: '896 creators', color: '#FFF0CE' },
  { name: 'Travel', count: '742 creators', color: '#DFF5EC' },
  { name: 'Beauty', count: '1,105 creators', color: '#FFE2EA' },
  { name: 'Tech', count: '514 creators', color: '#DFEDFF' },
  { name: 'Fitness', count: '687 creators', color: '#E8F3D8' },
] as const;

export const flowGroups = [
  {
    title: '01 · Start',
    items: [
      { path: 'splash', label: 'Splash' },
      { path: 'onboarding-1', label: 'Onboarding 1' },
      { path: 'onboarding-2', label: 'Onboarding 2' },
      { path: 'onboarding-3', label: 'Onboarding 3' },
      { path: 'welcome', label: 'Welcome' },
      { path: 'login', label: 'Login' },
      { path: 'otp', label: 'OTP' },
      { path: 'choose', label: 'Discover or create' },
    ],
  },
  {
    title: '02 · Go live',
    items: [
      { path: 'setup-basic', label: 'Basic info' },
      { path: 'setup-type', label: 'Creator type' },
      { path: 'setup-niche', label: 'Niche & rates' },
      { path: 'setup-portfolio', label: 'Portfolio & socials' },
      { path: 'setup-preview', label: 'Preview & publish' },
      { path: 'live', label: 'You’re live' },
    ],
  },
  {
    title: '03 · Discovery',
    items: [
      { path: 'home', label: 'Home feed' },
      { path: 'categories', label: 'Categories' },
      { path: 'search', label: 'Search results' },
      { path: 'filters', label: 'Filters' },
      { path: 'creator', label: 'Creator profile' },
    ],
  },
  {
    title: '04 · Connect',
    items: [
      { path: 'content', label: 'Content detail' },
      { path: 'enquiry', label: 'Send enquiry' },
      { path: 'chat', label: 'Chat' },
      { path: 'saved', label: 'Saved' },
      { path: 'review', label: 'Rate & review' },
    ],
  },
  {
    title: '05 · My space',
    items: [
      { path: 'dashboard', label: 'Dashboard' },
      { path: 'upload', label: 'Upload post' },
      { path: 'my-content', label: 'My content' },
      { path: 'inbox', label: 'Inbox' },
      { path: 'notifications', label: 'Notifications' },
    ],
  },
  {
    title: '06 · Account',
    items: [
      { path: 'my-profile', label: 'My profile' },
      { path: 'edit-profile', label: 'Edit profile' },
      { path: 'settings', label: 'Settings' },
      { path: 'help', label: 'Help' },
      { path: 'blocked', label: 'Blocked users' },
      { path: 'report', label: 'Report' },
      { path: 'delete', label: 'Delete account' },
    ],
  },
  {
    title: '07 · System states',
    items: [
      { path: 'empty', label: 'Empty' },
      { path: 'loading', label: 'Loading' },
      { path: 'error', label: 'Error' },
      { path: 'offline', label: 'No internet' },
    ],
  },
] as const;

export type ScreenPath = (typeof flowGroups)[number]['items'][number]['path'] | 'all-screens';

export const screenPaths: ScreenPath[] = [
  ...flowGroups.flatMap((group) => group.items.map((item) => item.path)),
  'all-screens',
];

export const onboardingSlides = {
  'onboarding-1': {
    step: '01 / 03',
    cardTitle: 'Find.',
    title: 'Find your people.',
    text: 'Discover independent creators across India, from your city to the next.',
    cta: 'Continue',
    next: 'onboarding-2' as ScreenPath,
    bg: '#EBE6FF',
    activeIndex: 0,
    showSkip: true,
  },
  'onboarding-2': {
    step: '02 / 03',
    cardTitle: 'Create.',
    title: 'Show your work.',
    text: 'Give your best work a home. Publish your creator profile whenever you’re ready.',
    cta: 'Continue',
    next: 'onboarding-3' as ScreenPath,
    bg: '#E4F78B',
    activeIndex: 1,
    showSkip: true,
  },
  'onboarding-3': {
    step: '03 / 03',
    cardTitle: 'Connect.',
    title: 'Make it happen.',
    text: 'Start a conversation, agree on a brief, and make something together.',
    cta: 'Continue',
    next: 'welcome' as ScreenPath,
    bg: '#FCDFE5',
    activeIndex: 2,
    showSkip: false,
  },
} as const;
