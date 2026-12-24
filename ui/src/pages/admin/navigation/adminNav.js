import {
  FiAlertCircle,
  FiBell,
  FiCalendar,
  FiDollarSign,
  FiFeather,
  FiFileText,
  FiHome,
  FiMonitor,
  FiShield,
  FiUsers,
} from 'react-icons/fi';
import { LuFilePen } from 'react-icons/lu';

export const ADMIN_FONT = 'Manrope, sans-serif';

export const adminShellColors = {
  ink: '#1A365D',
  muted: '#3e4a5c',
  line: '#e3e6ec',
  wash: '#F6FAFF',
  page: '#F6FAFF',
  blue: '#4A6EEB',
  blueLight: '#4A6EEB',
  blueSoft: '#DFE7FF',
  cardHover: '#DFE7FF',
  paper: '#ffffff',
  shadow: '0 8px 24px rgba(20, 23, 28, 0.08)',
  overlay: 'rgba(20, 23, 28, 0.28)',
};

export const adminNavGroups = [
  {
    label: 'Start',
    items: [
      {
        id: 'home',
        name: 'Home',
        path: '/admin/home',
        icon: FiHome,
      },
    ],
  },
  {
    label: 'On the website',
    items: [
      {
        id: 'announcements',
        name: 'Announcements',
        path: '/admin/announcements',
        icon: FiCalendar,
        job: 'Manage announcements on the website and in the presiding PPT',
      },
      {
        id: 'forms',
        name: 'Forms',
        path: '/admin/forms',
        icon: FiFileText,
        job: 'Create forms for people to sign up and get involved',
      },
      {
        id: 'live-sermon',
        name: 'Live sermon',
        path: '/admin/liveSermon',
        icon: FiMonitor,
        job: 'Manage the livestream page for the current service',
      },
      {
        id: 'popup',
        name: 'Pop up',
        path: '/admin/popup',
        icon: FiBell,
        job: 'Show a reminder or message when people open the website',
      },
      {
        id: 'sermon-notes',
        name: 'Sermon notes',
        path: '/admin/sermonNotes',
        icon: LuFilePen,
        job: 'Write notes people can follow during a service',
      },
    ],
  },
  {
    label: 'People',
    items: [
      {
        id: 'follow-up',
        name: 'Follow up',
        path: '/admin/followUp',
        icon: FiAlertCircle,
        job: 'Follow up with people after baptism',
      },
      {
        id: 'leadership',
        name: 'Leadership teams',
        path: '/admin/leadership-team',
        icon: FiShield,
        job: 'Update the leadership teams shown on the website',
      },
      {
        id: 'users',
        name: 'Users',
        path: '/admin/users',
        icon: FiUsers,
        job: 'Find members and update their details',
      },
    ],
  },
  {
    label: 'Campaigns',
    items: [
      {
        id: 'fundraise',
        name: 'Fundraise',
        path: '/admin/fundraise',
        icon: FiDollarSign,
        job: 'Manage fundraising campaigns',
      },
      {
        id: 'testimony',
        name: 'Testimony',
        path: '/admin/testimony',
        icon: FiFeather,
        job: 'Review testimonies and publish them on the website',
      },
    ],
  },
];

export const isAdminNavItemActive = (pathname, path) => {
  if (typeof pathname !== 'string' || typeof path !== 'string') return false;
  if (path === '/admin/home') {
    return (
      pathname === '/admin' ||
      pathname === '/admin/' ||
      pathname === '/admin/home' ||
      pathname === '/admin/home/'
    );
  }
  if (path === '/admin/forms') {
    return (
      pathname === '/admin/forms' ||
      pathname.startsWith('/admin/forms/') ||
      pathname === '/admin/formViewer' ||
      pathname.startsWith('/admin/formViewer/')
    );
  }
  return pathname === path || pathname.startsWith(`${path}/`);
};
