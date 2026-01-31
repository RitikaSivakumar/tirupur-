
import React, { useState, useMemo } from 'react';
import { Student, WeekDay } from '../types';
import { Search, Plus, Filter, Edit2, Trash2, Eye, User, Users, Phone, MapPin, GraduationCap, Calendar as CalendarIcon, ArrowUpDown, ChevronDown } from 'lucide-react';
import { DAYS_OF_WEEK } from '../constants';

interface StudentsProps {
  students: Student[];
  onAdd: (student: Student) => void;
  onDelete: (id: string) => void;
  onViewBiodata: (id: string) => void;
}

type SortOption = 'name-asc' | 'name-desc' | 'day-asc' | 'multi-day-name';

const DAY_ORDER: Record<string, number> = {
  [WeekDay.MONDAY]: 1,
  [WeekDay.TUESDAY]: 2,
  [WeekDay.WEDNESDAY]: 3,
  [WeekDay.THURSDAY]: 4,
  [WeekDay.FRIDAY]: 5,
  [WeekDay.SATURDAY]: 6,
};

const Students: React.FC<StudentsProps> = ({ students, onAdd, onDelete, onViewBiodata }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Partial<Student> | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('name-asc');
  const [showSortMenu, setShowSortMenu] = useState(false);

  const getEarliestDayValue = (assignedDays: WeekDay[]) => {
    if (!assignedDays || assignedDays.length === 0) return 99;
    return Math.min(...assignedDays.map(d => DAY_ORDER[d] || 99));
  };

  const processedStudents = useMemo(() => {
    // 1. Filter
    let result = students.filter(s => 
      s.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.college.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.phone.includes(searchTerm)
    );

    // 2. Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case 'name-asc':
          return a.fullName.localeCompare(b.fullName);
        case 'name-desc':
          return b.fullName.localeCompare(a.fullName);
        case 'day-asc':
          return getEarliestDayValue(a.assignedDays) - getEarliestDayValue(b.assignedDays);
        case 'multi-day-name':
          // Sort by day first
          const dayDiff = getEarliestDayValue(a.assignedDays) - getEarliestDayValue(b.assignedDays);
          if (dayDiff !== 0) return dayDiff;
          // Then by name
          return a.fullName.localeCompare(b.fullName);
        default:
          return 0;
      }
    });

    return result;
  }, [students, searchTerm, sortBy]);

  const handleOpenModal = (student?: Student) => {
    setEditingStudent(student || {
      fullName: '',
      dob: '',
      fatherName: '',
      motherName: '',
      phone: '',
      altPhone: '',
      address: '',
      college: '',
      status: 'Active',
      assignedDays: []
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingStudent && editingStudent.fullName) {
      onAdd(editingStudent as Student);
      setIsModalOpen(false);
      setEditingStudent(null);
    }
  };

  const toggleDay = (day: WeekDay) => {
    if (!editingStudent) return;
    const currentDays = editingStudent.assignedDays || [];
    const newDays = currentDays.includes(day)
      ? currentDays.filter(d => d !== day)
      : [...currentDays, day];
    setEditingStudent({ ...editingStudent, assignedDays: newDays });
  };

  const sortLabels: Record<SortOption, string> = {
    'name-asc': 'Name (A-Z)',
    'name-desc': 'Name (Z-A)',
    'day-asc': 'Assigned Day',
    'multi-day-name': 'Day & Name'
  };

  return (
    <div className="space-y-6">
      {/* Search & Actions Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search name, college, or phone..."
            className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto relative">
          <div className="relative flex-1 md:flex-none">
            <button 
              onClick={() => setShowSortMenu(!showSortMenu)}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-white border border-slate-200 text-slate-600 rounded-2xl font-bold text-sm hover:bg-slate-50 transition-colors"
            >
              <ArrowUpDown size={18} /> 
              <span className="hidden sm:inline">Sort:</span> {sortLabels[sortBy]}
              <ChevronDown size={14} className={`transition-transform ${showSortMenu ? 'rotate-180' : ''}`} />
            </button>
            
            {showSortMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-100 rounded-2xl shadow-xl z-50 overflow-hidden py-1">
                {(Object.keys(sortLabels) as SortOption[]).map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      setSortBy(option);
                      setShowSortMenu(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-sm font-medium transition-colors ${
                      sortBy === option ? 'bg-blue-50 text-blue-600' : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {sortLabels[option]}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button 
            onClick={() => handleOpenModal()}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-2xl font-bold text-sm hover:bg-blue-700 transition-all shadow-md shadow-blue-100"
          >
            <Plus size={20} /> Add Student
          </button>
        </div>
      </div>

      {/* Students Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {processedStudents.map((student) => (
          <div key={student.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition-all">
            <div className="p-5 flex-1">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center font-bold text-lg">
                  {student.fullName.charAt(0)}
                </div>
                <div className="flex gap-1">
                  <button 
                    onClick={() => handleOpenModal(student)}
                    className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button 
                    onClick={() => onDelete(student.id)}
                    className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              
              <h4 className="font-bold text-slate-900 text-lg mb-1 leading-tight group-hover:text-blue-600 transition-colors">{student.fullName}</h4>
              <p className="text-xs text-slate-500 mb-4 flex items-center gap-1.5">
                <GraduationCap size={14} className="text-slate-400" /> {student.college}
              </p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <Phone size={12} className="text-blue-500" />
                  <span>{student.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <MapPin size={12} className="text-blue-500" />
                  <span className="truncate">{student.address}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1">
                {student.assignedDays.sort((a,b) => DAY_ORDER[a] - DAY_ORDER[b]).map(day => (
                  <span key={day} className="px-1.5 py-0.5 bg-slate-100 text-slate-500 text-[9px] font-bold rounded uppercase">
                    {day.substring(0, 3)}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="px-5 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                student.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
              }`}>
                {student.status}
              </span>
              <button 
                onClick={() => onViewBiodata(student.id)}
                className="text-xs font-bold text-blue-600 flex items-center gap-1 hover:underline"
              >
                View Biodata <Eye size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {processedStudents.length === 0 && (
        <div className="h-96 flex flex-col items-center justify-center bg-white rounded-3xl border-2 border-dashed border-slate-200 text-slate-400 text-center p-8">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4">
            <Users size={40} strokeWidth={1} />
          </div>
          <h3 className="text-xl font-bold text-slate-700 mb-2">No Students Found</h3>
          <p className="max-w-xs mb-6">We couldn't find any students matching your criteria. Try adjusting your search or add a new student.</p>
          <button 
            onClick={() => handleOpenModal()}
            className="px-8 py-3 bg-blue-600 text-white rounded-2xl font-bold shadow-lg shadow-blue-200"
          >
            Add New Student
          </button>
        </div>
      )}

      {/* Modal - Add/Edit Student */}
      {isModalOpen && editingStudent && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-900">{editingStudent.id ? 'Edit' : 'Add New'} Student</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600"><Plus className="rotate-45" /></button>
            </div>
            
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8">
              {/* Basic Info */}
              <section className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                    <User size={18} />
                  </div>
                  <h4 className="font-bold text-slate-800">Basic Information</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Full Name *</label>
                    <input
                      required
                      value={editingStudent.fullName}
                      onChange={(e) => setEditingStudent({ ...editingStudent, fullName: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                      placeholder="Enter full name"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Date of Birth *</label>
                    <input
                      required
                      type="date"
                      value={editingStudent.dob}
                      onChange={(e) => setEditingStudent({ ...editingStudent, dob: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Father's Name</label>
                    <input
                      value={editingStudent.fatherName}
                      onChange={(e) => setEditingStudent({ ...editingStudent, fatherName: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Mother's Name</label>
                    <input
                      value={editingStudent.motherName}
                      onChange={(e) => setEditingStudent({ ...editingStudent, motherName: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                </div>
              </section>

              {/* Contact & Education */}
              <section className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600">
                    <GraduationCap size={18} />
                  </div>
                  <h4 className="font-bold text-slate-800">Contact & Education</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Mobile Number *</label>
                    <input
                      required
                      value={editingStudent.phone}
                      onChange={(e) => setEditingStudent({ ...editingStudent, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                      placeholder="e.g. 9876543210"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Alt Mobile</label>
                    <input
                      value={editingStudent.altPhone}
                      onChange={(e) => setEditingStudent({ ...editingStudent, altPhone: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">College / School Name</label>
                    <input
                      value={editingStudent.college}
                      onChange={(e) => setEditingStudent({ ...editingStudent, college: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Address</label>
                    <textarea
                      value={editingStudent.address}
                      onChange={(e) => setEditingStudent({ ...editingStudent, address: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none h-20 resize-none"
                    />
                  </div>
                </div>
              </section>

              {/* Academy Assignment */}
              <section className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center text-green-600">
                    <CalendarIcon size={18} />
                  </div>
                  <h4 className="font-bold text-slate-800">Academy Assignment</h4>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Assigned Weekly Days</label>
                  <div className="flex flex-wrap gap-2">
                    {DAYS_OF_WEEK.map((day) => (
                      <button
                        key={day}
                        type="button"
                        onClick={() => toggleDay(day as WeekDay)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                          editingStudent.assignedDays?.includes(day as WeekDay)
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-white text-slate-600 border-slate-200 hover:border-blue-200'
                        }`}
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Status</label>
                  <select
                    value={editingStudent.status}
                    onChange={(e) => setEditingStudent({ ...editingStudent, status: e.target.value as 'Active' | 'Inactive' })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </section>

              <div className="pt-4 flex gap-4 sticky bottom-0 bg-white py-4 border-t border-slate-50">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-8 py-4 bg-slate-100 text-slate-600 font-bold rounded-2xl hover:bg-slate-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 shadow-xl shadow-blue-100 transition-colors"
                >
                  {editingStudent.id ? 'Save Changes' : 'Register Student'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Students;
