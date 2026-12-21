import React from 'react';
import {
  Activity,
  AtSign,
  Bell,
  Bolt,
  CalendarClock,
  Ellipsis,
  Globe,
  Globe2,
  MessageCircleMore,
  Palette,
  ScrollText,
  Server,
  TrendingUp,
  Unplug,
  User,
} from 'lucide-react';

export interface AdminMenuItem {
  path: string;
  label: string;
  icon: React.ReactNode;
  children?: AdminMenuItem[];
  external?: boolean;
}

export const adminMenuItems: AdminMenuItem[] = [
  { path: '/htd', label: '服务器', icon: <Server size={18} /> },
  { path: '/htd/websites', label: '网站', icon: <Globe2 size={18} /> },
  {
    path: '/htd/settings',
    label: '系统设置',
    icon: <Bolt size={18} />,
    children: [
      { path: '/htd/settings', label: '站点设置', icon: <Globe size={16} /> },
      { path: '/htd/settings/general', label: '通用设置', icon: <Ellipsis size={16} /> },
    ],
  },
  {
    path: '/htd/notifications',
    label: '通知管理',
    icon: <Bell size={18} />,
    children: [
      { path: '/htd/notifications/settings', label: '通知设置', icon: <MessageCircleMore size={16} /> },
      { path: '/htd/notifications/offline', label: '离线通知', icon: <Unplug size={16} /> },
      { path: '/htd/notifications/expiry', label: '到期通知', icon: <CalendarClock size={16} /> },
      { path: '/htd/notifications/load', label: '负载通知', icon: <TrendingUp size={16} /> },
    ],
  },
  { path: '/htd/ping', label: '延迟监测', icon: <Activity size={18} /> },
  { path: '/htd/themes', label: '主题管理', icon: <Palette size={18} /> },
  { path: '/htd/logs', label: '审计日志', icon: <ScrollText size={18} /> },
  { path: '/htd/account', label: '账户', icon: <User size={18} /> },
  { path: '/htd/about', label: '关于', icon: <AtSign size={18} /> },
];

export function isAdminMenuPathActive(itemPath: string, currentPath: string) {
  if (itemPath === '/htd/settings') return currentPath.startsWith('/htd/settings');
  if (itemPath === '/htd/notifications') {
    return currentPath.startsWith('/htd/notifications') ||
      currentPath.startsWith('/htd/notification');
  }
  if (itemPath === '/htd/themes') return currentPath.startsWith('/htd/themes');
  if (itemPath === '/htd') return currentPath === '/htd' || currentPath.startsWith('/htd/clients');
  return currentPath === itemPath;
}

export function isAdminChildPathActive(childPath: string, currentPath: string) {
  if (childPath === '/htd/settings') {
    return currentPath === childPath || currentPath === '/htd/settings/site';
  }

  if (childPath === '/htd/settings/general') {
    return currentPath === childPath || currentPath.startsWith(`${childPath}/`);
  }

  if (childPath === '/htd/notifications/settings') {
    return currentPath === childPath ||
      currentPath.startsWith(`${childPath}/`) ||
      currentPath === '/htd/settings/notification' ||
      currentPath.startsWith('/htd/settings/notification/');
  }

  if (childPath === '/htd/notifications/offline') {
    return currentPath === childPath ||
      currentPath.startsWith(`${childPath}/`) ||
      currentPath === '/htd/notification/offline' ||
      currentPath.startsWith('/htd/notification/offline/');
  }

  if (childPath === '/htd/notifications/load') {
    return currentPath === childPath ||
      currentPath.startsWith(`${childPath}/`) ||
      currentPath === '/htd/notification/load' ||
      currentPath.startsWith('/htd/notification/load/');
  }

  if (childPath === '/htd/notifications/expiry') {
    return currentPath === childPath ||
      currentPath.startsWith(`${childPath}/`) ||
      currentPath === '/htd/notification/expiry' ||
      currentPath.startsWith('/htd/notification/expiry/');
  }

  return currentPath === childPath || currentPath.startsWith(`${childPath}/`);
}

export function getAdminSectionTitle(pathname: string) {
  if (
    pathname.startsWith('/htd/notifications/settings') ||
    pathname.startsWith('/htd/settings/notification')
  ) return '通知设置';
  if (pathname.startsWith('/htd/settings/general')) return '通用设置';
  if (pathname.startsWith('/htd/settings')) return '站点设置';
  if (
    pathname.startsWith('/htd/notifications/offline') ||
    pathname.startsWith('/htd/notification/offline')
  ) return '离线通知';
  if (
    pathname.startsWith('/htd/notifications/load') ||
    pathname.startsWith('/htd/notification/load')
  ) return '负载通知';
  if (
    pathname.startsWith('/htd/notifications/expiry') ||
    pathname.startsWith('/htd/notification/expiry')
  ) return '到期通知';
  if (
    pathname.startsWith('/htd/notifications') ||
    pathname.startsWith('/htd/notification')
  ) return '通知管理';
  if (pathname.startsWith('/htd/ping')) return '延迟监测';
  if (pathname.startsWith('/htd/themes')) return '主题管理';
  if (pathname.startsWith('/htd/websites')) return '网站';
  if (pathname.startsWith('/htd/logs')) return '审计日志';
  if (pathname.startsWith('/htd/account')) return '账户设置';
  if (pathname.startsWith('/htd/about')) return '关于';
  if (pathname === '/htd' || pathname.startsWith('/htd/clients')) return '服务器';
  return '管理后台';
}
