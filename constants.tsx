
import React from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  IdCard, 
  Cake, 
  Settings, 
  Plus, 
  Search, 
  Bell, 
  ChevronRight,
  MoreVertical,
  CheckCircle,
  XCircle,
  Clock,
  MapPin,
  Phone,
  GraduationCap,
  ClipboardCheck,
  History
} from 'lucide-react';

export const COLORS = {
  primary: '#3b82f6', // blue-500
  secondary: '#64748b', // slate-500
  success: '#22c55e', // green-500
  warning: '#f59e0b', // amber-500
  danger: '#ef4444', // red-500
};

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { id: 'schedule', label: 'Schedule', icon: <Calendar size={20} /> },
  { id: 'attendance', label: 'Attendance', icon: <ClipboardCheck size={20} /> },
  { id: 'attendance-history', label: 'History', icon: <History size={20} /> },
  { id: 'students', label: 'Students', icon: <Users size={20} /> },
  { id: 'biodata', label: 'Biodata', icon: <IdCard size={20} /> },
  { id: 'birthdays', label: 'Birthdays', icon: <Cake size={20} /> },
  { id: 'settings', label: 'Settings', icon: <Settings size={20} /> },
];

export const DAYS_OF_WEEK = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday'
] as const;
