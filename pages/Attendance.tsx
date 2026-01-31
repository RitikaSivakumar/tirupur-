
import React, { useState, useMemo } from 'react';
import { Student, ScheduleItem, WeekDay, AttendanceRecord } from '../types';
import { ClipboardCheck, Download, Save, Check, X, Calendar as CalendarIcon, Users, Clock, CheckSquare, FileSpreadsheet } from 'lucide-react';
// Removed parseISO import as it is not exported from date-fns in this context
import { format, isValid } from 'date-fns';

interface AttendanceProps {
  students: Student[];
  schedule: ScheduleItem[];
  attendance: AttendanceRecord[];
  onSave: (record: AttendanceRecord) => void;
}

const Attendance: React.FC<AttendanceProps> = ({ students, schedule, attendance, onSave }) => {
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [selectedBatchId, setSelectedBatchId] = useState<string>('');
  const [markingState, setMarkingState] = useState<Record<string, boolean>>({});

  const weekDayForSelectedDate = useMemo(() => {
    // Using new Date() instead of parseISO
    const date = new Date(selectedDate);
    if (!isValid(date)) return WeekDay.MONDAY;
    const dayIndex = date.getDay(); // 0 is Sunday
    // Map 1-6 (Mon-Sat) to our WeekDay, handle Sunday (0) as Monday for fallback
    const daysMap = [WeekDay.MONDAY, WeekDay.MONDAY, WeekDay.TUESDAY, WeekDay.WEDNESDAY, WeekDay.THURSDAY, WeekDay.FRIDAY, WeekDay.SATURDAY];
    return daysMap[dayIndex];
  }, [selectedDate]);

  const availableBatches = useMemo(() => {
    return schedule.filter(s => s.day === weekDayForSelectedDate);
  }, [schedule, weekDayForSelectedDate]);

  const selectedBatch = useMemo(() => {
    return schedule.find(s => s.id === selectedBatchId);
  }, [schedule, selectedBatchId]);

  const currentBatchStudents = useMemo(() => {
    if (!selectedBatch) return [];
    return selectedBatch.studentIds
      .map(id => students.find(s => s.id === id))
      .filter((s): s is Student => !!s);
  }, [selectedBatch, students]);

  // Load existing attendance if it exists for this date/batch
  React.useEffect(() => {
    if (selectedBatchId && selectedDate) {
      const existing = attendance.find(a => a.scheduleId === selectedBatchId && a.date === selectedDate);
      const newState: Record<string, boolean> = {};
      if (existing) {
        currentBatchStudents.forEach(s => {
          newState[s.id] = existing.presentStudentIds.includes(s.id);
        });
      } else {
        // Default to all absent (false)
        currentBatchStudents.forEach(s => {
          newState[s.id] = false; 
        });
      }
      setMarkingState(newState);
    }
  }, [selectedBatchId, selectedDate, attendance, currentBatchStudents]);

  const toggleAttendance = (studentId: string) => {
    setMarkingState(prev => ({
      ...prev,
      [studentId]: !prev[studentId]
    }));
  };

  const markAllPresent = () => {
    const newState: Record<string, boolean> = {};
    currentBatchStudents.forEach(student => {
      newState[student.id] = true;
    });
    setMarkingState(newState);
  };

  const handleSave = () => {
    if (!selectedBatchId) return;
    const presentIds = Object.entries(markingState)
      .filter(([_, present]) => present)
      .map(([id, _]) => id);
    
    onSave({
      id: '', // Will be generated
      scheduleId: selectedBatchId,
      date: selectedDate,
      presentStudentIds: presentIds
    });
    alert('Attendance saved successfully!');
  };

  const downloadCSV = () => {
    if (!selectedBatch || currentBatchStudents.length === 0) return;

    const headers = ['Student ID', 'Name', 'Status', 'Date', 'Batch', 'Time'];
    const rows = currentBatchStudents.map(s => [
      s.id,
      s.fullName,
      markingState[s.id] ? 'Present' : 'Absent',
      selectedDate,
      selectedBatch.batchName,
      selectedBatch.timeSlot
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Attendance_${selectedBatch.batchName}_${selectedDate}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Selection Header */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <CalendarIcon size={12} className="text-blue-500" /> Choose Date
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => {
              setSelectedDate(e.target.value);
              setSelectedBatchId(''); // Reset batch on date change
            }}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-medium"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <Clock size={12} className="text-blue-500" /> Select Batch ({weekDayForSelectedDate})
          </label>
          <select
            value={selectedBatchId}
            onChange={(e) => setSelectedBatchId(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-medium"
          >
            <option value="">-- Select a Batch --</option>
            {availableBatches.map(b => (
              <option key={b.id} value={b.id}>{b.name}</option>
            ))}
          </select>
        </div>

        <div className="flex items-end gap-2">
          <button 
            disabled={!selectedBatchId}
            onClick={downloadCSV}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl font-bold text-sm hover:bg-slate-50 transition-colors disabled:opacity-50"
          >
            <Download size={18} /> Download CSV
          </button>
          <button 
            disabled={!selectedBatchId}
            onClick={handleSave}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl font-bold text-sm hover:bg-blue-700 transition-all shadow-md shadow-blue-100 disabled:opacity-50"
          >
            <Save size={18} /> Save
          </button>
        </div>
      </div>

      {/* Attendance List */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        {selectedBatchId ? (
          <>
            <div className="p-6 border-b border-slate-50 flex flex-col sm:flex-row sm:items-center justify-between bg-slate-50/50 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                  <ClipboardCheck size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{selectedBatch?.batchName}</h3>
                  <p className="text-xs text-slate-500">{currentBatchStudents.length} Students enrolled</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 flex-wrap">
                 <button 
                   onClick={markAllPresent}
                   className="px-3 py-1.5 bg-green-100 text-green-700 border border-green-200 rounded-lg text-xs font-bold hover:bg-green-200 transition-colors flex items-center gap-2"
                 >
                   <CheckSquare size={14} /> Mark All Present
                 </button>

                 <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Present</p>
                      <p className="text-lg font-black text-green-600">{Object.values(markingState).filter(v => v).length}</p>
                    </div>
                    <div className="w-px h-8 bg-slate-200"></div>
                    <div className="text-right">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Absent</p>
                      <p className="text-lg font-black text-red-600">{Object.values(markingState).filter(v => !v).length}</p>
                    </div>
                 </div>
              </div>
            </div>

            <div className="divide-y divide-slate-50 max-h-[500px] overflow-y-auto">
              {currentBatchStudents.length > 0 ? (
                currentBatchStudents.map((student) => (
                  <div key={student.id} className="p-4 flex items-center justify-between hover:bg-slate-50/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${
                        markingState[student.id] ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                      }`}>
                        {student.fullName.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-slate-800">{student.fullName}</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{student.college}</p>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => toggleAttendance(student.id)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-xs transition-all border ${
                        markingState[student.id] 
                          ? 'bg-green-50 text-green-700 border-green-200' 
                          : 'bg-red-50 text-red-700 border-red-200'
                      }`}
                    >
                      {markingState[student.id] ? <Check size={14} /> : <X size={14} />}
                      {markingState[student.id] ? 'PRESENT' : 'ABSENT'}
                    </button>
                  </div>
                ))
              ) : (
                <div className="p-12 text-center text-slate-400">
                   <Users className="mx-auto mb-4 opacity-20" size={48} />
                   <p>No students assigned to this batch.</p>
                </div>
              )}
            </div>
            
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-center">
               <button 
                  onClick={downloadCSV}
                  className="text-xs font-bold text-slate-500 hover:text-blue-600 flex items-center gap-2 transition-colors"
                >
                  <FileSpreadsheet size={14} /> Export current list to Excel/CSV
               </button>
            </div>
          </>
        ) : (
          <div className="h-80 flex flex-col items-center justify-center text-slate-400 p-8 text-center">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
              <ClipboardCheck size={40} strokeWidth={1} />
            </div>
            <h3 className="text-xl font-bold text-slate-700 mb-2">Ready to take Attendance?</h3>
            <p className="max-w-xs">Select a date and a batch from the options above to begin marking student presence for today.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Attendance;
