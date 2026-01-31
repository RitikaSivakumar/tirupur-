
import React, { useState } from 'react';
import { WeekDay, ScheduleItem, Student } from '../types';
import { DAYS_OF_WEEK } from '../constants';
import { Clock, Plus, Users, Edit3, Trash2, Calendar as CalendarIcon, Info } from 'lucide-react';

interface ScheduleProps {
  schedule: ScheduleItem[];
  students: Student[];
  onAdd: (item: ScheduleItem) => void;
  onDelete: (id: string) => void;
}

const Schedule: React.FC<ScheduleProps> = ({ schedule, students, onAdd, onDelete }) => {
  const [activeDay, setActiveDay] = useState<WeekDay>(WeekDay.MONDAY);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Partial<ScheduleItem> | null>(null);

  const daySchedule = schedule.filter(item => item.day === activeDay);

  const handleOpenModal = (item?: ScheduleItem) => {
    setEditingItem(item || { day: activeDay, batchName: '', timeSlot: '', studentIds: [], notes: '' });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingItem && editingItem.batchName && editingItem.timeSlot) {
      onAdd(editingItem as ScheduleItem);
      setIsModalOpen(false);
      setEditingItem(null);
    }
  };

  const toggleStudent = (id: string) => {
    if (!editingItem) return;
    const currentIds = editingItem.studentIds || [];
    const newIds = currentIds.includes(id)
      ? currentIds.filter(cid => cid !== id)
      : [...currentIds, id];
    setEditingItem({ ...editingItem, studentIds: newIds });
  };

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      {/* Day Selector */}
      <div className="flex overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0 gap-2 scrollbar-hide">
        {DAYS_OF_WEEK.map((day) => (
          <button
            key={day}
            onClick={() => setActiveDay(day as WeekDay)}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all border ${
              activeDay === day
                ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-100'
                : 'bg-white text-slate-600 border-slate-200 hover:border-blue-200'
            }`}
          >
            {day}
          </button>
        ))}
      </div>

      {/* Schedule Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-slate-800">{activeDay} Schedule</h3>
          <p className="text-sm text-slate-500">Manage batches and student lists for this day</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl font-bold text-sm hover:bg-blue-700 transition-all shadow-sm"
        >
          <Plus size={18} /> Add Batch
        </button>
      </div>

      {/* Batches List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {daySchedule.length > 0 ? (
          daySchedule.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col group hover:border-blue-200 transition-all">
              <div className="p-5 border-b border-slate-50">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
                    <CalendarIcon size={20} />
                  </div>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => handleOpenModal(item)} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                      <Edit3 size={16} />
                    </button>
                    <button onClick={() => onDelete(item.id!)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                <h4 className="text-lg font-bold text-slate-900 mb-1">{item.batchName}</h4>
                <div className="flex items-center gap-2 text-slate-500 mb-4">
                  <Clock size={14} className="text-blue-500" />
                  <span className="text-xs font-medium">{item.timeSlot}</span>
                </div>
                {item.notes && (
                  <div className="flex gap-2 p-2 bg-slate-50 rounded-lg border border-slate-100">
                    <Info size={14} className="text-slate-400 mt-0.5" />
                    <p className="text-[11px] text-slate-600 leading-relaxed italic">{item.notes}</p>
                  </div>
                )}
              </div>
              <div className="bg-slate-50/50 p-5">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Assigned Students ({item.studentIds.length})</p>
                <div className="flex flex-wrap gap-2">
                  {item.studentIds.length > 0 ? (
                    item.studentIds.map(sid => {
                      const student = students.find(s => s.id === sid);
                      return student ? (
                        <div key={sid} className="px-2.5 py-1 bg-white border border-slate-100 rounded-lg text-[11px] font-medium text-slate-700 shadow-sm">
                          {student.fullName}
                        </div>
                      ) : null;
                    })
                  ) : (
                    <p className="text-xs text-slate-400">No students assigned</p>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full h-64 flex flex-col items-center justify-center bg-white border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 space-y-4">
            <div className="p-4 bg-slate-50 rounded-full">
              <CalendarIcon size={32} strokeWidth={1.5} />
            </div>
            <div className="text-center">
              <p className="font-semibold text-slate-600">No batches for {activeDay}</p>
              <p className="text-sm">Create a new batch to get started</p>
            </div>
            <button 
              onClick={() => handleOpenModal()}
              className="px-4 py-2 bg-slate-100 text-slate-600 rounded-xl font-bold text-xs hover:bg-slate-200 transition-colors"
            >
              Add First Batch
            </button>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && editingItem && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-900">{editingItem.id ? 'Edit' : 'New'} Batch - {activeDay}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600"><Plus className="rotate-45" /></button>
            </div>
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase">Batch Name</label>
                  <input
                    required
                    value={editingItem.batchName}
                    onChange={(e) => setEditingItem({ ...editingItem, batchName: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                    placeholder="e.g. Morning Advanced"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase">Time Slot</label>
                  <input
                    required
                    value={editingItem.timeSlot}
                    onChange={(e) => setEditingItem({ ...editingItem, timeSlot: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                    placeholder="e.g. 08:00 AM - 10:00 AM"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase">Tutor Notes (Optional)</label>
                <textarea
                  value={editingItem.notes}
                  onChange={(e) => setEditingItem({ ...editingItem, notes: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all h-24 resize-none"
                  placeholder="Additional details..."
                />
              </div>

              <div className="space-y-3">
                <label className="text-xs font-bold text-slate-500 uppercase">Select Students ({editingItem.studentIds?.length})</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-60 overflow-y-auto p-1">
                  {students.filter(s => s.status === 'Active').map((student) => (
                    <button
                      key={student.id}
                      type="button"
                      onClick={() => toggleStudent(student.id)}
                      className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
                        editingItem.studentIds?.includes(student.id)
                          ? 'bg-blue-50 border-blue-500 text-blue-700'
                          : 'bg-white border-slate-200 text-slate-600 hover:border-blue-200'
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                         editingItem.studentIds?.includes(student.id) ? 'bg-blue-200' : 'bg-slate-100'
                      }`}>
                        {student.fullName.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold truncate">{student.fullName}</p>
                        <p className="text-[10px] opacity-70">{student.college}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-6 py-3 border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-md shadow-blue-100 transition-colors"
                >
                  {editingItem.id ? 'Update Batch' : 'Create Batch'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Schedule;
