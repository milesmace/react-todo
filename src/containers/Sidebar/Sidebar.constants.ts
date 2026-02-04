import { Home, Settings } from 'lucide-react';

import { ROUTES } from '@/constants';

export const NAV_ITEMS = [
  {
    label: 'Home',
    path: ROUTES.HOME,
    icon: Home,
  },
  {
    label: 'Settings',
    path: '/settings',
    icon: Settings,
  },
];
