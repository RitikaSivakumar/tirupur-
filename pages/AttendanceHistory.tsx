
import React, { useState, useMemo } from 'react';
import { Student, ScheduleItem, AttendanceRecord } from '../types';
import { History, Download, Search, Calendar, Users, Filter, FileSpreadsheet, ChevronRight } from 'lucide-react';
// Removed parseISO import as it is not exported from date-fns in this context
import { format } from 'date-fns';

interface AttendanceHistoryProps {
  students: Student[];
  schedule: ScheduleItem[];
  attendance: AttendanceRecord[];
}

const AttendanceHistory: React.FC<AttendanceHistoryProps> = ({ students, schedule, attendance }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBatch, setFilterBatch] = useState<string>('all');

  const processedHistory = useMemo(() => {
    return [...attendance]
      .sort((a, b) => b.date.localeCompare(a.date))
      .map(record => {
        const batch = schedule.find(s => s.id === record.scheduleId);
        return {
          ...record,
          batchName: batch?.batchName || 'Unknown Batch',
          timeSlot: batch?.timeSlot || 'N/A',
          totalStudents: batch?.studentIds.length || 0,
          presentCount: record.presentStudentIds.length
        };
      })
      .filter(record => {
        const matchesSearch = record.batchName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            record.date.includes(searchTerm);
        const matchesBatch = filterBatch === 'all' || record.scheduleId === filterBatch;
        return matchesSearch && matchesBatch;
      });
  }, [attendance, schedule, searchTerm, filterBatch]);

  const downloadFullHistoryCSV = () => {
    if (attendance.length === 0) {
      alert('No attendance data available to download.');
      return;
    }

    const headers = ['Date', 'Batch Name', 'Time Slot', 'Student ID', 'Student Name', 'Status'];
    const rows: string[][] = [];

    // Flatten data: for every attendance session, list every student assigned to that batch
    attendance.forEach(record => {
      const batch = schedule.find(s => s.id === record.scheduleId);
      if (!batch) return;

      batch.studentIds.forEach(studentId => {
        const student = students.find(s => s.id === studentId);
        if (!student) return;

        const isPresent = record.presentStudentIds.includes(studentId);
        rows.push([
          record.date,
          batch.batchName,
          batch.timeSlot,
          student.id,
          student.fullName,
          isPresent ? 'Present' : 'Absent'
        ]);
      });
    });

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `R3_Academy_Full_Attendance_History_${format(new Date(), 'yyyy-MM-dd')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const batches = useMemo(() => {
    const uniqueBatches = new Set<string>();
    const list: { id: string; name: string }[] = [];
    schedule.forEach(s => {
      if (!uniqueBatches.has(s.batchName)) {
        uniqueBatches.add(s.batchName);
        list.push({ id: s.id, name: s.batchName });
      }
    });
    return list;
  }, [schedule]);

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="text"
              placeholder="Search date or batch..."
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="relative flex-1 md:w-48">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <select
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm appearance-none"
              value={filterBatch}
              onChange={(e) => setFilterBatch(e.target.value)}
            >
              <option value="all">All Batches</option>
              {batches.map(b => (
                <option key={b.id} value={b.id}>{b.name}</option>
              ))}
            </select>
          </div>
        </div>

        <button 
          onClick={downloadFullHistoryCSV}
          className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl font-bold text-sm hover:bg-blue-700 transition-all shadow-md shadow-blue-100"
        >
          <Download size={18} /> Export Full History
        </button>
      </div>

      {/* History Table */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-100">Date</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-100">Batch Info</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-100">Attendance</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-100 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {processedHistory.length > 0 ? (
                processedHistory.map((record) => (
                  <tr key={record.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                          <Calendar size={18} />
                        </div>
                        <div>
                          {/* Using new Date() instead of parseISO */}
                          <p className="font-bold text-slate-800">{record.date}</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase">{format(new Date(record.date), 'EEEE')}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-bold text-slate-800">{record.batchName}</p>
                      <p className="text-xs text-slate-500">{record.timeSlot}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="flex -space-x-2">
                           {[...Array(Math.min(3, record.presentCount))].map((_, i) => (
                             <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-green-100 flex items-center justify-center text-[8px] font-bold text-green-600">P</div>
                           ))}
                           {record.totalStudents - record.presentCount > 0 && (
                             <div className="w-6 h-6 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[8px] font-bold text-slate-400">
                               +{record.totalStudents - record.presentCount}
                             </div>
                           )}
                        </div>
                        <div>
                          <span className="text-sm font-black text-slate-900">{record.presentCount}</span>
                          <span className="text-xs text-slate-400 ml-1">/ {record.totalStudents}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                       <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                         <ChevronRight size={18} />
                       </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-6 py-20 text-center text-slate-400">
                    <div className="flex flex-col items-center">
                      <History size={48} className="opacity-10 mb-4" />
                      <p className="text-lg font-bold text-slate-600">No logs found</p>
                      <p className="text-sm">Attendance records will appear here once marked.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary Footer */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-slate-200">
        <div>
          <h4 className="text-2xl font-black mb-1">Archive Summary</h4>
          <p className="text-slate-400 text-sm">You have recorded {attendance.length} sessions in total.</p>
        </div>
        <div className="flex items-center gap-10">
          <div className="text-center">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Average Attendance</p>
            <p className="text-3xl font-black text-green-400">
              {attendance.length > 0 
                ? Math.round((attendance.reduce((acc, r) => acc + r.presentStudentIds.length, 0) / attendance.reduce((acc, r) => {
                  const b = schedule.find(s => s.id === r.scheduleId);
                  return acc + (b?.studentIds.length || 0);
                }, 0)) * 100)
                : 0}%
            </p>
          </div>
          <div className="w-px h-12 bg-slate-800 hidden md:block"></div>
          <button 
            onClick={downloadFullHistoryCSV}
            className="flex items-center gap-2 px-6 py-3 bg-white text-slate-900 rounded-2xl font-black text-xs hover:bg-slate-100 transition-colors"
          >
            <FileSpreadsheet size={16} /> DOWNLOAD ALL AS CSV
          </button>
        </div>
      </div>
    </div>
  );
};

export default AttendanceHistory;
