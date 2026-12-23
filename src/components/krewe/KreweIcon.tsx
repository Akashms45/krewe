import {
  ArrowLeft,
  Bell,
  Bookmark,
  ChevronRight,
  Heart,
  Home,
  Inbox,
  Plus,
  Search,
  Send,
  Star,
  User,
  Wifi,
  X,
} from 'lucide-react-native';

import { kreweColors } from '@/theme';

export type KreweIconName =
  | 'arrow'
  | 'bell'
  | 'bookmark'
  | 'chevron'
  | 'heart'
  | 'home'
  | 'inbox'
  | 'plus'
  | 'search'
  | 'send'
  | 'star'
  | 'user'
  | 'wifi'
  | 'x';

export interface KreweIconProps {
  name: KreweIconName;
  size?: number;
  color?: string;
  fill?: string;
  strokeWidth?: number;
}

export function KreweIcon({
  name,
  size = 21,
  color = kreweColors.ink,
  fill = 'none',
  strokeWidth = 1.8,
}: KreweIconProps) {
  const props = { size, color, fill, strokeWidth };

  switch (name) {
    case 'arrow':
      return <ArrowLeft {...props} />;
    case 'bell':
      return <Bell {...props} />;
    case 'bookmark':
      return <Bookmark {...props} />;
    case 'chevron':
      return <ChevronRight {...props} />;
    case 'heart':
      return <Heart {...props} />;
    case 'home':
      return <Home {...props} />;
    case 'inbox':
      return <Inbox {...props} />;
    case 'plus':
      return <Plus {...props} />;
    case 'search':
      return <Search {...props} />;
    case 'send':
      return <Send {...props} />;
    case 'star':
      return <Star {...props} />;
    case 'user':
      return <User {...props} />;
    case 'wifi':
      return <Wifi {...props} />;
    case 'x':
      return <X {...props} />;
  }
}
