
import React from 'react';
import { Student, ScheduleItem, WeekDay } from '../types';
import { isBirthdayToday, getUpcomingBirthdays, formatDisplayDate } from '../utils';
import { Users, Calendar, Cake, ChevronRight, Clock, Plus } from 'lucide-react';
import { DAYS_OF_WEEK } from '../constants';

interface DashboardProps {
  students: Student[];
  schedule: ScheduleItem[];
  onNavigate: (tab: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ students, schedule, onNavigate }) => {
  const today = DAYS_OF_WEEK[new Date().getDay() - 1] || WeekDay.MONDAY;
  const todayClasses = schedule.filter(s => s.day === today);
  const todayBirthdays = students.filter(s => isBirthdayToday(s.dob));
  const upcomingBirthdays = getUpcomingBirthdays(students, 7);

  const stats = [
    { label: 'Total Students', value: students.length, icon: <Users className="text-blue-500" />, bg: 'bg-blue-50' },
    { label: "Today's Classes", value: todayClasses.length, icon: <Calendar className="text-indigo-500" />, bg: 'bg-indigo-50' },
    { label: "Today's Birthdays", value: todayBirthdays.length, icon: <Cake className="text-pink-500" />, bg: 'bg-pink-50' },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className={`p-3 rounded-xl ${stat.bg}`}>{stat.icon}</div>
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Schedule */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col">
          <div className="p-6 border-b border-slate-50 flex items-center justify-between">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <Clock size={18} className="text-blue-500" />
              Today's Classes ({today})
            </h3>
            <button 
              onClick={() => onNavigate('schedule')}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              View All <ChevronRight size={14} />
            </button>
          </div>
          <div className="p-6 flex-1">
            {todayClasses.length > 0 ? (
              <div className="space-y-4">
                {todayClasses.map((item) => (
                  <div key={item.id} className="p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-blue-100 transition-colors cursor-pointer group">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{item.batchName}</h4>
                      <span className="px-2 py-1 bg-white text-[10px] font-bold text-blue-600 rounded-md border border-blue-100 uppercase">{item.timeSlot}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        <Users size={12} /> {item.studentIds.length} Students
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-40 flex flex-col items-center justify-center text-slate-400 space-y-2">
                <Calendar size={32} strokeWidth={1.5} />
                <p className="text-sm">No classes scheduled for today</p>
              </div>
            )}
          </div>
        </div>

        {/* Birthday Feed */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col">
          <div className="p-6 border-b border-slate-50 flex items-center justify-between">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <Cake size={18} className="text-pink-500" />
              Birthdays (Next 7 Days)
            </h3>
            <button 
              onClick={() => onNavigate('birthdays')}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              Calendar <ChevronRight size={14} />
            </button>
          </div>
          <div className="p-6 flex-1">
            {upcomingBirthdays.length > 0 ? (
              <div className="space-y-4">
                {upcomingBirthdays.map((student) => (
                  <div key={student.id} className={`p-4 rounded-xl border flex items-center gap-4 ${
                    isBirthdayToday(student.dob) ? 'bg-pink-50 border-pink-100' : 'bg-slate-50 border-slate-100'
                  }`}>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${
                       isBirthdayToday(student.dob) ? 'bg-pink-200 text-pink-600' : 'bg-blue-100 text-blue-600'
                    }`}>
                      {student.fullName.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-slate-800">{student.fullName}</h4>
                        {isBirthdayToday(student.dob) && (
                          <span className="px-2 py-0.5 bg-pink-500 text-[10px] font-bold text-white rounded-full uppercase">Today!</span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500">
                        {isBirthdayToday(student.dob) ? 'Happy Birthday!' : `Next Birthday: ${formatDisplayDate(student.dob.slice(0, 4) + student.dob.slice(4))}`}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-40 flex flex-col items-center justify-center text-slate-400 space-y-2">
                <Cake size={32} strokeWidth={1.5} />
                <p className="text-sm">No birthdays in the next 7 days</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white">
        <div className="max-w-xl">
          <h3 className="text-2xl font-bold mb-2">Welcome Back, Tutor!</h3>
          <p className="text-blue-100 mb-6 text-sm">Managing your academy has never been easier. Add new students or update your weekly schedule with just a few clicks.</p>
          <div className="flex flex-wrap gap-3">
            <button 
              onClick={() => onNavigate('students')}
              className="px-4 py-2 bg-white text-blue-600 font-bold rounded-xl text-sm flex items-center gap-2 hover:bg-blue-50 transition-colors"
            >
              <Plus size={18} /> New Student
            </button>
            <button 
               onClick={() => onNavigate('schedule')}
              className="px-4 py-2 bg-blue-500/20 backdrop-blur-sm border border-blue-400/30 text-white font-bold rounded-xl text-sm flex items-center gap-2 hover:bg-blue-500/30 transition-colors"
            >
              Manage Schedule
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
