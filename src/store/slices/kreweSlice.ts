import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface CreatorProfile {
  id: string;
  name: string;
  handle: string;
  niche: string;
  city: string;
  rate: string;
  rateValue: number;
  color: string;
  initials: string;
  hasPhoto: boolean;
  bio: string;
  tagline: string;
  creatorType: string;
  followers: string;
  followerBucket: '5k–25k' | '25k+';
  rating: number;
  reviewsCount: number;
  languages: string[];
  categories: string[];
  replyTime: string;
}

export interface PostItem {
  id: string;
  creatorId: string;
  title: string;
  category: string;
  caption: string;
  tags: string[];
  label: string;
  bg: string;
  hasPhoto: boolean;
  views: number;
  likes: number;
  saves: number;
  status: 'published' | 'draft';
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  mine: boolean;
  text: string;
  fileSize?: string;
  attachmentType?: 'image' | 'video' | 'document';
  attachmentUri?: string;
  attachmentName?: string;
  sentAt: string;
}

export interface ConversationThread {
  id: string;
  creatorId?: string;
  name: string;
  initials: string;
  bg: string;
  fg: string;
  status: 'enquiry' | 'active';
  contextLabel: string;
  contextMeta: string;
  unread: boolean;
  lastTime: string;
  messages: ChatMessage[];
}

export interface NotificationItem {
  id: string;
  group: 'TODAY' | 'THIS WEEK';
  title: string;
  text: string;
  time: string;
  icon: 'inbox' | 'bookmark' | 'star' | 'heart';
  unread: boolean;
  target: 'inbox' | 'my-profile' | 'content';
}

export interface BlockedUser {
  id: string;
  name: string;
  handle: string;
  initials: string;
}

export interface ReviewItem {
  id: string;
  creatorId: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface FilterState {
  categories: string[];
  city: string;
  languages: string[];
  maxBudget: number;
  followers: 'Any' | '5k–25k' | '25k+';
  minRating: number;
}

export interface MyProfileState {
  name: string;
  handle: string;
  city: string;
  bio: string;
  rate: string;
  creatorTypes: string[];
  niches: string[];
  instagram: string;
  website: string;
  portfolioCount: number;
  isLive: boolean;
  hasPhoto: boolean;
}

export interface SettingsState {
  notificationsEnabled: boolean;
  discoverable: boolean;
  language: 'English' | 'Hindi' | 'Tamil' | 'Kannada';
  privacyPrivate: boolean;
}

export interface ToastState {
  message: string;
  tone: 'info' | 'success' | 'error';
  id: number;
}

export interface KreweState {
  phone: string;
  expectedOtp: string;
  isAuthenticated: boolean;
  intent: 'discover' | 'create' | null;
  profile: MyProfileState;
  creators: CreatorProfile[];
  posts: PostItem[];
  threads: ConversationThread[];
  notifications: NotificationItem[];
  blockedUsers: BlockedUser[];
  reviews: ReviewItem[];
  savedCreatorIds: string[];
  savedPostIds: string[];
  likedPostIds: string[];
  searchQuery: string;
  activeSearchChip: string;
  filters: FilterState;
  selectedCreatorId: string;
  selectedPostId: string;
  activeThreadId: string;
  settings: SettingsState;
  reports: string[];
  toast: ToastState | null;
  profileViews: number;
}

const initialCreators: CreatorProfile[] = [
  {
    id: 'ananya',
    name: 'Ananya Rao',
    handle: '@ananyamakes',
    niche: 'Fashion · UGC',
    city: 'Bengaluru',
    rate: '₹4,500',
    rateValue: 4500,
    color: '#F0E7FF',
    initials: 'AR',
    hasPhoto: true,
    bio: 'Making scroll-stopping UGC for brands that care about people, not polish.',
    tagline: 'Fashion, beauty & the real life in between.',
    creatorType: 'UGC CREATOR',
    followers: '12.8k',
    followerBucket: '5k–25k',
    rating: 4.9,
    reviewsCount: 38,
    languages: ['English', 'Hindi', 'Kannada'],
    categories: ['UGC', 'Fashion', 'Beauty', 'Lifestyle'],
    replyTime: 'Usually replies in 2 hours',
  },
  {
    id: 'kabir',
    name: 'Kabir Shah',
    handle: '@kabirframes',
    niche: 'Travel · Film',
    city: 'Mumbai',
    rate: '₹6,000',
    rateValue: 6000,
    color: '#DFF5EC',
    initials: 'KS',
    hasPhoto: false,
    bio: 'Cinematic short-form reels and travel storytelling built for high retention.',
    tagline: 'Visual stories shot on the move across India.',
    creatorType: 'VIDEOGRAPHER',
    followers: '29.4k',
    followerBucket: '25k+',
    rating: 4.8,
    reviewsCount: 24,
    languages: ['English', 'Hindi'],
    categories: ['Travel', 'UGC'],
    replyTime: 'Usually replies in 4 hours',
  },
  {
    id: 'mira',
    name: 'Mira Iyer',
    handle: '@miratastes',
    niche: 'Food · Lifestyle',
    city: 'Chennai',
    rate: '₹3,500',
    rateValue: 3500,
    color: '#FFF0CE',
    initials: 'MI',
    hasPhoto: false,
    bio: 'Honest food reviews, café launches, and home-cooking product stories.',
    tagline: 'Crave-worthy frames for everyday food brands.',
    creatorType: 'FOOD CREATOR',
    followers: '9.6k',
    followerBucket: '5k–25k',
    rating: 4.9,
    reviewsCount: 19,
    languages: ['English', 'Tamil'],
    categories: ['Food', 'Lifestyle', 'UGC'],
    replyTime: 'Usually replies in 1 hour',
  },
];

const initialPosts: PostItem[] = [
  {
    id: 'post-1',
    creatorId: 'ananya',
    title: 'Summer, but make it cobalt.',
    category: 'Fashion',
    caption:
      'A quick, high-energy product story for an everyday fashion label. Shot and edited in Bengaluru.',
    tags: ['fashion', 'ugc', 'reels'],
    label: 'COBALT',
    bg: '#E8DFFF',
    hasPhoto: true,
    views: 846,
    likes: 2400,
    saves: 386,
    status: 'published',
    createdAt: '2d ago',
  },
  {
    id: 'post-2',
    creatorId: 'ananya',
    title: 'Skin first morning routine',
    category: 'Beauty',
    caption: 'Natural daylight skincare routine tailored for Gen Z first-time buyers.',
    tags: ['beauty', 'skincare'],
    label: 'GLOW UP',
    bg: '#FFCFDE',
    hasPhoto: false,
    views: 1692,
    likes: 980,
    saves: 142,
    status: 'published',
    createdAt: '5d ago',
  },
  {
    id: 'post-3',
    creatorId: 'ananya',
    title: 'City walk lookbook',
    category: 'Fashion',
    caption: 'Three effortless street-style transitions shot around Indiranagar.',
    tags: ['fashion', 'streetstyle'],
    label: 'CITY WALK',
    bg: '#CBFF72',
    hasPhoto: false,
    views: 2538,
    likes: 1510,
    saves: 214,
    status: 'published',
    createdAt: '1w ago',
  },
  {
    id: 'post-4',
    creatorId: 'ananya',
    title: 'Slow Sunday morning',
    category: 'Lifestyle',
    caption: 'Matcha, journaling, and soft homewear styling in a 30-second vertical story.',
    tags: ['lifestyle', 'morning'],
    label: 'MORNING',
    bg: '#CBE1FF',
    hasPhoto: false,
    views: 3384,
    likes: 1120,
    saves: 195,
    status: 'published',
    createdAt: '2w ago',
  },
  {
    id: 'post-5',
    creatorId: 'ananya',
    title: 'Monsoon essentials draft',
    category: 'Fashion',
    caption: 'Outline and shot list for upcoming waterproof footwear collaboration.',
    tags: ['fashion', 'draft'],
    label: 'MONSOON',
    bg: '#FFF0CE',
    hasPhoto: false,
    views: 0,
    likes: 0,
    saves: 0,
    status: 'draft',
    createdAt: 'Draft',
  },
];

const initialThreads: ConversationThread[] = [
  {
    id: 'thread-mango',
    creatorId: 'ananya',
    name: 'Mango Street',
    initials: 'MS',
    bg: '#FFE2EA',
    fg: '#B63F63',
    status: 'enquiry',
    contextLabel: 'ENQUIRY · UGC VIDEO',
    contextMeta: '₹8,000 · Summer campaign',
    unread: true,
    lastTime: '12m',
    messages: [
      {
        id: 'm1',
        mine: false,
        text: 'Hi Ananya! Could you share your availability for our summer campaign reel?',
        sentAt: '12m ago',
      },
    ],
  },
  {
    id: 'thread-nua',
    creatorId: 'ananya',
    name: 'Nua Foods',
    initials: 'NF',
    bg: '#DFF5EC',
    fg: '#1D7758',
    status: 'active',
    contextLabel: 'ACTIVE · PRODUCT REEL',
    contextMeta: '₹5,000 · Within 1 week',
    unread: true,
    lastTime: '2h',
    messages: [
      {
        id: 'm2',
        mine: true,
        text: 'Just shared the first cut link with natural lighting!',
        sentAt: '3h ago',
      },
      {
        id: 'm3',
        mine: false,
        text: 'We loved the first cut!',
        sentAt: '2h ago',
      },
    ],
  },
  {
    id: 'thread-kabir',
    creatorId: 'kabir',
    name: 'Kabir Shah',
    initials: 'KS',
    bg: '#FFF0CE',
    fg: '#9A6A12',
    status: 'active',
    contextLabel: 'COLLAB · TRAVEL FILM',
    contextMeta: '₹6,000 · Within 2 weeks',
    unread: false,
    lastTime: '1d',
    messages: [
      {
        id: 'm4',
        mine: true,
        text: 'Hi Ananya! We’re launching a summer edit and love your natural, story-led style.',
        sentAt: 'Yesterday',
      },
      {
        id: 'm5',
        mine: false,
        text: 'Hey! This sounds right up my street. Could you share the moodboard?',
        sentAt: 'Yesterday',
      },
      {
        id: 'm6',
        mine: true,
        text: 'Summer_edit.pdf',
        fileSize: '2.4 MB',
        sentAt: 'Yesterday',
      },
      {
        id: 'm7',
        mine: false,
        text: 'Love the direction. I can deliver a first cut by next Friday.',
        sentAt: '1d ago',
      },
    ],
  },
  {
    id: 'thread-plum',
    creatorId: 'mira',
    name: 'Studio Plum',
    initials: 'SP',
    bg: '#DFEDFF',
    fg: '#356AA8',
    status: 'enquiry',
    contextLabel: 'ENQUIRY · LOOKBOOK',
    contextMeta: '₹4,500 · Flexible',
    unread: false,
    lastTime: '3d',
    messages: [
      {
        id: 'm8',
        mine: false,
        text: 'Thank you for the quick reply',
        sentAt: '3d ago',
      },
    ],
  },
];

const initialNotifications: NotificationItem[] = [
  {
    id: 'n1',
    group: 'TODAY',
    title: 'New enquiry',
    text: 'Mango Street wants to work with you.',
    time: '12m',
    icon: 'inbox',
    unread: true,
    target: 'inbox',
  },
  {
    id: 'n2',
    group: 'TODAY',
    title: 'Profile saved',
    text: 'Rhea from Palm Studio saved your profile.',
    time: '1h',
    icon: 'bookmark',
    unread: false,
    target: 'my-profile',
  },
  {
    id: 'n3',
    group: 'TODAY',
    title: 'Post milestone',
    text: '“Summer, but make it cobalt” hit 2k views.',
    time: '4h',
    icon: 'star',
    unread: false,
    target: 'content',
  },
  {
    id: 'n4',
    group: 'THIS WEEK',
    title: '12 new appreciations',
    text: 'People are loving your latest post.',
    time: '2d',
    icon: 'heart',
    unread: false,
    target: 'content',
  },
];

export const defaultFilters: FilterState = {
  categories: ['UGC', 'Fashion'],
  city: 'Bengaluru',
  languages: ['English'],
  maxBudget: 10000,
  followers: 'Any',
  minRating: 4.0,
};

const initialState: KreweState = {
  phone: '98765 43210',
  expectedOtp: '123456',
  isAuthenticated: false,
  intent: null,
  profile: {
    name: 'Ananya Rao',
    handle: '@ananyamakes',
    city: 'Bengaluru, Karnataka',
    bio: 'Fashion, beauty & the real life in between.',
    rate: '4500',
    creatorTypes: ['UGC creator', 'Influencer'],
    niches: ['Fashion', 'Beauty', 'Lifestyle'],
    instagram: 'instagram.com/ananyamakes',
    website: '',
    portfolioCount: 1,
    isLive: true,
    hasPhoto: true,
  },
  creators: initialCreators,
  posts: initialPosts,
  threads: initialThreads,
  notifications: initialNotifications,
  blockedUsers: [{ id: 'rohan', name: 'Rohan Kapoor', handle: '@rohancreates', initials: 'RK' }],
  reviews: [],
  savedCreatorIds: ['ananya'],
  savedPostIds: ['post-1'],
  likedPostIds: [],
  searchQuery: '',
  activeSearchChip: 'For you',
  filters: defaultFilters,
  selectedCreatorId: 'ananya',
  selectedPostId: 'post-1',
  activeThreadId: 'thread-mango',
  settings: {
    notificationsEnabled: true,
    discoverable: true,
    language: 'English',
    privacyPrivate: false,
  },
  reports: [],
  toast: null,
  profileViews: 1284,
};

let msgSeq = 0;

const kreweSlice = createSlice({
  name: 'krewe',
  initialState,
  reducers: {
    setPhone(state, action: PayloadAction<string>) {
      state.phone = action.payload;
    },
    setExpectedOtp(state, action: PayloadAction<string>) {
      state.expectedOtp = action.payload;
    },
    setAuthenticated(state, action: PayloadAction<boolean>) {
      state.isAuthenticated = action.payload;
    },
    setIntent(state, action: PayloadAction<'discover' | 'create' | null>) {
      state.intent = action.payload;
    },
    updateProfile(state, action: PayloadAction<Partial<MyProfileState>>) {
      state.profile = { ...state.profile, ...action.payload };
    },
    publishProfile(state) {
      state.profile.isLive = true;
    },
    toggleCreatorType(state, action: PayloadAction<string>) {
      const value = action.payload;
      const list = state.profile.creatorTypes;
      state.profile.creatorTypes = list.includes(value)
        ? list.filter((item) => item !== value)
        : [...list, value];
    },
    toggleNiche(state, action: PayloadAction<string>) {
      const value = action.payload;
      const list = state.profile.niches;
      state.profile.niches = list.includes(value)
        ? list.filter((item) => item !== value)
        : [...list, value];
    },
    addPortfolioSlot(state) {
      if (state.profile.portfolioCount < 3) {
        state.profile.portfolioCount += 1;
      }
    },
    toggleSaveCreator(state, action: PayloadAction<string>) {
      const id = action.payload;
      state.savedCreatorIds = state.savedCreatorIds.includes(id)
        ? state.savedCreatorIds.filter((item) => item !== id)
        : [...state.savedCreatorIds, id];
    },
    toggleSavePost(state, action: PayloadAction<string>) {
      const id = action.payload;
      const post = state.posts.find((p) => p.id === id);
      const alreadySaved = state.savedPostIds.includes(id);
      state.savedPostIds = alreadySaved
        ? state.savedPostIds.filter((item) => item !== id)
        : [...state.savedPostIds, id];
      if (post) {
        post.saves = Math.max(0, post.saves + (alreadySaved ? -1 : 1));
      }
    },
    toggleLikePost(state, action: PayloadAction<string>) {
      const id = action.payload;
      const post = state.posts.find((p) => p.id === id);
      const alreadyLiked = state.likedPostIds.includes(id);
      state.likedPostIds = alreadyLiked
        ? state.likedPostIds.filter((item) => item !== id)
        : [...state.likedPostIds, id];
      if (post) {
        post.likes = Math.max(0, post.likes + (alreadyLiked ? -1 : 1));
      }
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    setActiveSearchChip(state, action: PayloadAction<string>) {
      state.activeSearchChip = action.payload;
    },
    updateFilters(state, action: PayloadAction<Partial<FilterState>>) {
      state.filters = { ...state.filters, ...action.payload };
    },
    resetFilters(state) {
      state.filters = {
        categories: [],
        city: '',
        languages: [],
        maxBudget: 10000,
        followers: 'Any',
        minRating: 4.0,
      };
    },
    selectCreator(state, action: PayloadAction<string>) {
      state.selectedCreatorId = action.payload;
    },
    selectPost(state, action: PayloadAction<string>) {
      state.selectedPostId = action.payload;
    },
    selectThread(state, action: PayloadAction<string>) {
      state.activeThreadId = action.payload;
      const thread = state.threads.find((t) => t.id === action.payload);
      if (thread) {
        thread.unread = false;
      }
    },
    sendEnquiry(
      state,
      action: PayloadAction<{
        creatorId: string;
        deliverable: string;
        budget: string;
        timeline: string;
        message: string;
      }>,
    ) {
      const { creatorId, deliverable, budget, timeline, message } = action.payload;
      const creator = state.creators.find((c) => c.id === creatorId) ?? state.creators[0];
      if (!creator) return;

      const threadId = `thread-${Date.now()}`;
      state.threads.unshift({
        id: threadId,
        creatorId: creator.id,
        name: creator.name,
        initials: creator.initials,
        bg: creator.color,
        fg: '#6340F5',
        status: 'enquiry',
        contextLabel: `ENQUIRY · ${deliverable.toUpperCase()}`,
        contextMeta: `${budget} · ${timeline}`,
        unread: false,
        lastTime: 'Just now',
        messages: [
          {
            id: `msg-${Date.now()}`,
            mine: true,
            text: message,
            sentAt: 'Just now',
          },
        ],
      });
      state.activeThreadId = threadId;
    },
    sendMessage(
      state,
      action: PayloadAction<{
        threadId: string;
        text: string;
        fileSize?: string;
        attachmentType?: 'image' | 'video' | 'document';
        attachmentUri?: string;
        attachmentName?: string;
      }>,
    ) {
      const { threadId, text, fileSize, attachmentType, attachmentUri, attachmentName } =
        action.payload;
      const thread = state.threads.find((t) => t.id === threadId);
      if (!thread) return;
      msgSeq += 1;
      thread.messages.push({
        id: `msg-${Date.now()}-${msgSeq}`,
        mine: true,
        text,
        fileSize,
        attachmentType,
        attachmentUri,
        attachmentName,
        sentAt: 'Just now',
      });
      thread.lastTime = 'Just now';
      thread.unread = false;
    },
    addPost(
      state,
      action: PayloadAction<{
        title: string;
        category: string;
        caption: string;
        tags: string[];
        status: 'published' | 'draft';
        hasPhoto: boolean;
      }>,
    ) {
      const { title, category, caption, tags, status, hasPhoto } = action.payload;
      const palette = ['#E8DFFF', '#FFCFDE', '#CBFF72', '#CBE1FF', '#FFF0CE'];
      const bg = palette[state.posts.length % palette.length] ?? '#E8DFFF';
      const newPost: PostItem = {
        id: `post-${Date.now()}`,
        creatorId: 'ananya',
        title,
        category,
        caption,
        tags,
        label: title.slice(0, 10).toUpperCase() || 'NEW POST',
        bg,
        hasPhoto,
        views: 0,
        likes: 0,
        saves: 0,
        status,
        createdAt: status === 'draft' ? 'Draft' : 'Just now',
      };
      state.posts.unshift(newPost);
      state.selectedPostId = newPost.id;
    },
    submitReview(
      state,
      action: PayloadAction<{ creatorId: string; rating: number; comment: string }>,
    ) {
      const { creatorId, rating, comment } = action.payload;
      state.reviews.unshift({
        id: `rev-${Date.now()}`,
        creatorId,
        rating,
        comment,
        createdAt: 'Just now',
      });
      const creator = state.creators.find((c) => c.id === creatorId);
      if (creator) {
        const total = creator.rating * creator.reviewsCount + rating;
        creator.reviewsCount += 1;
        creator.rating = Number((total / creator.reviewsCount).toFixed(1));
      }
    },
    markNotificationRead(state, action: PayloadAction<string>) {
      const item = state.notifications.find((n) => n.id === action.payload);
      if (item) item.unread = false;
    },
    markAllNotificationsRead(state) {
      state.notifications.forEach((n) => {
        n.unread = false;
      });
    },
    unblockUser(state, action: PayloadAction<string>) {
      state.blockedUsers = state.blockedUsers.filter((u) => u.id !== action.payload);
    },
    updateSettings(state, action: PayloadAction<Partial<SettingsState>>) {
      state.settings = { ...state.settings, ...action.payload };
    },
    addReport(state, action: PayloadAction<string>) {
      state.reports.push(action.payload);
    },
    logout(state) {
      state.isAuthenticated = false;
      state.intent = null;
    },
    showToast(
      state,
      action: PayloadAction<{ message: string; tone?: 'info' | 'success' | 'error' }>,
    ) {
      state.toast = {
        message: action.payload.message,
        tone: action.payload.tone ?? 'success',
        id: Date.now(),
      };
    },
    clearToast(state) {
      state.toast = null;
    },
  },
});

export const {
  setPhone,
  setExpectedOtp,
  setAuthenticated,
  setIntent,
  updateProfile,
  publishProfile,
  toggleCreatorType,
  toggleNiche,
  addPortfolioSlot,
  toggleSaveCreator,
  toggleSavePost,
  toggleLikePost,
  setSearchQuery,
  setActiveSearchChip,
  updateFilters,
  resetFilters,
  selectCreator,
  selectPost,
  selectThread,
  sendEnquiry,
  sendMessage,
  addPost,
  submitReview,
  markNotificationRead,
  markAllNotificationsRead,
  unblockUser,
  updateSettings,
  addReport,
  logout,
  showToast,
  clearToast,
} = kreweSlice.actions;

export const kreweReducer = kreweSlice.reducer;
