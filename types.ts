
export enum WeekDay {
  MONDAY = 'Monday',
  TUESDAY = 'Tuesday',
  WEDNESDAY = 'Wednesday',
  THURSDAY = 'Thursday',
  FRIDAY = 'Friday',
  SATURDAY = 'Saturday'
}

export interface Student {
  id: string;
  fullName: string;
  dob: string; // ISO string YYYY-MM-DD
  fatherName: string;
  motherName: string;
  phone: string;
  altPhone: string;
  address: string;
  college: string;
  notes?: string;
  assignedDays: WeekDay[];
  status: 'Active' | 'Inactive';
  createdAt: string;
}

export interface ScheduleItem {
  id: string;
  day: WeekDay;
  batchName: string;
  timeSlot: string;
  studentIds: string[];
  notes?: string;
}

export interface AttendanceRecord {
  id: string;
  scheduleId: string;
  date: string; // YYYY-MM-DD
  presentStudentIds: string[];
}

export interface Notification {
  id: string;
  type: 'birthday' | 'schedule' | 'general';
  message: string;
  date: string;
  read: boolean;
}
