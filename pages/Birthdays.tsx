
import React, { useState } from 'react';
import { Student } from '../types';
import { getUpcomingBirthdays, isBirthdayToday, formatDisplayDate, calculateAge } from '../utils';
import { Cake, Calendar, Gift, Search, ArrowRight, User, MapPin, Building, ChevronRight, Filter } from 'lucide-react';

interface BirthdaysProps {
  students: Student[];
}

const Birthdays: React.FC<BirthdaysProps> = ({ students }) => {
  const [filter, setFilter] = useState<'all' | '7days' | '15days' | '30days'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const todayBirthdays = students.filter(s => isBirthdayToday(s.dob));
  const upcoming7 = getUpcomingBirthdays(students, 7).filter(s => !isBirthdayToday(s.dob));
  const upcoming30 = getUpcomingBirthdays(students, 30).filter(s => !isBirthdayToday(s.dob) && !upcoming7.find(u => u.id === s.id));

  const allFiltered = students
    .filter(s => 
      s.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || 
      s.college.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      const aMonth = new Date(a.dob).getMonth();
      const bMonth = new Date(b.dob).getMonth();
      if (aMonth !== bMonth) return aMonth - bMonth;
      return new Date(a.dob).getDate() - new Date(b.dob).getDate();
    });

  return (
    <div className="space-y-8">
      {/* Today Section */}
      {todayBirthdays.length > 0 && (
        <section className="bg-gradient-to-br from-pink-500 via-rose-500 to-orange-500 rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl shadow-pink-200">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-white/20 backdrop-blur-md rounded-2xl border border-white/30">
                <Gift className="text-white" size={24} />
              </div>
              <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight">Today's Celebrations! 🎉</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {todayBirthdays.map(student => (
                <div key={student.id} className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 flex items-center gap-6 group hover:bg-white/20 transition-all cursor-pointer">
                  <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center text-4xl shadow-xl transform group-hover:scale-110 transition-transform">
                    🎂
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold leading-tight mb-1">{student.fullName}</h3>
                    <p className="text-pink-100 font-medium text-sm">Turning {calculateAge(student.dob)} Today!</p>
                    <div className="mt-3 flex items-center gap-2 text-xs font-bold bg-white text-pink-600 px-3 py-1.5 rounded-full w-fit">
                      WISH NOW <ArrowRight size={14} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-pink-400/20 rounded-full translate-y-1/3 -translate-x-1/3 blur-2xl"></div>
        </section>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Upcoming Lists */}
        <div className="xl:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-extrabold text-slate-900 flex items-center gap-3">
              <Calendar className="text-blue-500" />
              Coming Soon
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Next 7 Days */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden h-fit">
              <div className="p-6 border-b border-slate-50 bg-slate-50/50 flex justify-between items-center">
                <h4 className="font-bold text-slate-800 text-sm uppercase tracking-widest">Next 7 Days</h4>
                <span className="px-2 py-1 bg-blue-100 text-blue-600 text-[10px] font-bold rounded-lg">{upcoming7.length}</span>
              </div>
              <div className="p-6 space-y-4">
                {upcoming7.length > 0 ? (
                  upcoming7.map(student => (
                    <div key={student.id} className="flex items-center gap-4 group cursor-pointer">
                      <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-500 font-bold group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                        {student.fullName.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-slate-800 text-sm truncate">{student.fullName}</p>
                        <p className="text-xs text-slate-500">{formatDisplayDate(student.dob.slice(0, 4) + student.dob.slice(4))}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-md">In 3 Days</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-400 italic text-center py-4">No upcoming birthdays soon</p>
                )}
              </div>
            </div>

             {/* Next 30 Days */}
             <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden h-fit">
              <div className="p-6 border-b border-slate-50 bg-slate-50/50 flex justify-between items-center">
                <h4 className="font-bold text-slate-800 text-sm uppercase tracking-widest">Next 30 Days</h4>
                <span className="px-2 py-1 bg-slate-100 text-slate-500 text-[10px] font-bold rounded-lg">{upcoming30.length}</span>
              </div>
              <div className="p-6 space-y-4">
                {upcoming30.length > 0 ? (
                  upcoming30.map(student => (
                    <div key={student.id} className="flex items-center gap-4 group cursor-pointer">
                      <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-500 font-bold group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-colors">
                        {student.fullName.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-slate-800 text-sm truncate">{student.fullName}</p>
                        <p className="text-xs text-slate-500">{formatDisplayDate(student.dob.slice(0, 4) + student.dob.slice(4))}</p>
                      </div>
                      <ChevronRight size={16} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-400 italic text-center py-4">Nothing scheduled</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Full Calendar / Filterable List */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm flex flex-col h-[600px] overflow-hidden">
          <div className="p-6 border-b border-slate-50 space-y-4">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <Cake size={18} className="text-pink-500" />
              Full Calendar
            </h3>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input
                type="text"
                placeholder="Find a birthday..."
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {allFiltered.map(student => (
              <div key={student.id} className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 transition-colors group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500">
                    {new Date(student.dob).toLocaleString('default', { month: 'short' })}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">{student.fullName}</p>
                    <p className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">
                      {new Date(student.dob).getDate()} {new Date(student.dob).toLocaleString('default', { month: 'long' })}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-400 font-bold">{student.college}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Birthdays;
