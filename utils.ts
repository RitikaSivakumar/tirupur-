
import { differenceInYears, format, addDays, isSameDay, getMonth, getDate } from 'date-fns';

// Using new Date() instead of parseISO as it is not exported from date-fns in this context
export const calculateAge = (dob: string): number => {
  if (!dob) return 0;
  return differenceInYears(new Date(), new Date(dob));
};

// Using new Date() instead of parseISO as it is not exported from date-fns in this context
export const formatDisplayDate = (date: string): string => {
  if (!date) return 'N/A';
  return format(new Date(date), 'dd MMM yyyy');
};

// Using new Date() instead of parseISO as it is not exported from date-fns in this context
export const getNextOccurrence = (dob: string): Date => {
  const birthDate = new Date(dob);
  const now = new Date();
  const currentYear = now.getFullYear();
  
  const birthdayThisYear = new Date(currentYear, getMonth(birthDate), getDate(birthDate));
  
  if (birthdayThisYear < now && !isSameDay(birthdayThisYear, now)) {
    return new Date(currentYear + 1, getMonth(birthDate), getDate(birthDate));
  }
  
  return birthdayThisYear;
};

// Using new Date() instead of parseISO as it is not exported from date-fns in this context
export const isBirthdayToday = (dob: string): boolean => {
  const birthDate = new Date(dob);
  const now = new Date();
  return getMonth(birthDate) === getMonth(now) && getDate(birthDate) === getDate(now);
};

export const getUpcomingBirthdays = (students: any[], daysLimit: number = 30) => {
  const now = new Date();
  const limitDate = addDays(now, daysLimit);
  
  return students
    .map(student => ({
      ...student,
      nextBirthday: getNextOccurrence(student.dob)
    }))
    .filter(student => student.nextBirthday <= limitDate)
    .sort((a, b) => a.nextBirthday.getTime() - b.nextBirthday.getTime());
};

export const generateId = () => Math.random().toString(36).substr(2, 9);
