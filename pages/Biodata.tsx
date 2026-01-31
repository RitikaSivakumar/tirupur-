
import React, { useState } from 'react';
import { Student } from '../types';
import { calculateAge, formatDisplayDate } from '../utils';
import { Search, IdCard, ExternalLink, Download, FileText, Filter, Phone, Mail, MapPin, Building, Calendar, Info, User } from 'lucide-react';

interface BiodataProps {
  students: Student[];
  selectedId?: string | null;
}

const Biodata: React.FC<BiodataProps> = ({ students, selectedId }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeStudentId, setActiveStudentId] = useState<string | null>(selectedId || null);

  const filteredStudents = students.filter(s => 
    s.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.college.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeStudent = students.find(s => s.id === (activeStudentId || selectedId));

  const downloadSingleBiodata = (student: Student) => {
    const content = `
R3 ACADEMY - STUDENT BIODATA
---------------------------
Student ID: ${student.id}
Full Name: ${student.fullName}
Date of Birth: ${formatDisplayDate(student.dob)}
Age: ${calculateAge(student.dob)}
College/School: ${student.college}
Status: ${student.status}

PARENTAL DETAILS
----------------
Father's Name: ${student.fatherName || 'N/A'}
Mother's Name: ${student.motherName || 'N/A'}

CONTACT INFORMATION
-------------------
Primary Phone: ${student.phone}
Alt Phone: ${student.altPhone || 'N/A'}
Address: ${student.address || 'N/A'}

ACADEMY DETAILS
---------------
Assigned Days: ${student.assignedDays.join(', ')}
Joined Date: ${formatDisplayDate(student.createdAt)}

NOTES
-----
${student.notes || 'No additional notes.'}
---------------------------
Generated on: ${new Date().toLocaleString()}
    `;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Biodata_${student.fullName.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const downloadAllBiodataCSV = () => {
    if (students.length === 0) return;

    const headers = [
      'ID', 'Full Name', 'DOB', 'Age', 'Father Name', 'Mother Name', 
      'Phone', 'Alt Phone', 'Address', 'College', 'Assigned Days', 'Status'
    ];
    
    const rows = students.map(s => [
      s.id,
      s.fullName,
      s.dob,
      calculateAge(s.dob),
      s.fatherName,
      s.motherName,
      s.phone,
      s.altPhone,
      s.address?.replace(/,/g, ';'), // Escape commas for CSV
      s.college,
      s.assignedDays.join('|'),
      s.status
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell || ''}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `R3_Academy_All_Students_Directory_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-12rem)] min-h-[600px]">
      {/* List Sidebar */}
      <div className="w-full lg:w-96 bg-white rounded-3xl border border-slate-100 shadow-sm flex flex-col overflow-hidden">
        <div className="p-6 border-b border-slate-50 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                <IdCard size={18} />
              </div>
              <h3 className="font-bold text-slate-800">Student Directory</h3>
            </div>
            <button 
              onClick={downloadAllBiodataCSV}
              title="Download All as CSV"
              className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
            >
              <Download size={18} />
            </button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="text"
              placeholder="Search directory..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none outline-none transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-1">
          {filteredStudents.length > 0 ? (
            filteredStudents.map(student => (
              <button
                key={student.id}
                onClick={() => setActiveStudentId(student.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-2xl text-left transition-all group ${
                  activeStudentId === student.id
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-100'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold shrink-0 ${
                  activeStudentId === student.id ? 'bg-blue-500' : 'bg-slate-100 text-slate-500'
                }`}>
                  {student.fullName.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold truncate group-hover:underline decoration-white/30 underline-offset-2">{student.fullName}</p>
                  <p className={`text-[10px] truncate ${activeStudentId === student.id ? 'text-blue-100' : 'text-slate-400'}`}>
                    {student.college}
                  </p>
                </div>
                <ExternalLink size={14} className={activeStudentId === student.id ? 'text-white/50' : 'text-slate-300'} />
              </button>
            ))
          ) : (
            <div className="text-center py-12 text-slate-400">
              <p className="text-sm italic">No students found</p>
            </div>
          )}
        </div>
      </div>

      {/* Profile View */}
      <div className="flex-1 bg-white rounded-3xl border border-slate-100 shadow-sm flex flex-col overflow-hidden overflow-y-auto print:shadow-none print:border-none">
        {activeStudent ? (
          <div className="p-0">
            {/* Profile Cover/Header */}
            <div className="h-40 bg-gradient-to-r from-blue-600 to-indigo-700 p-8 relative print:bg-none print:from-white print:to-white print:text-slate-900 print:h-auto print:p-0 print:mb-8">
              <div className="flex items-center gap-6 relative z-10">
                <div className="w-24 h-24 bg-white rounded-3xl shadow-xl flex items-center justify-center text-3xl font-bold text-blue-600 border-4 border-white/20 print:shadow-none print:border-slate-200">
                  {activeStudent.fullName.charAt(0)}
                </div>
                <div className="text-white print:text-slate-900">
                  <div className="flex items-center gap-3 mb-1">
                    <h2 className="text-3xl font-extrabold">{activeStudent.fullName}</h2>
                    <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-widest border border-white/10 print:border-slate-200 print:bg-slate-100">
                      ID: {activeStudent.id}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-blue-100 text-sm font-medium print:text-slate-500">
                    <span className="flex items-center gap-1.5"><Building size={14} /> {activeStudent.college}</span>
                    <span className="w-1 h-1 bg-white/30 rounded-full print:bg-slate-300"></span>
                    <span className="flex items-center gap-1.5"><Calendar size={14} /> Joined {formatDisplayDate(activeStudent.createdAt)}</span>
                  </div>
                </div>
              </div>
              
              <div className="absolute top-6 right-8 flex gap-2 print:hidden">
                <button 
                  onClick={() => downloadSingleBiodata(activeStudent)}
                  title="Download as Text"
                  className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-xl backdrop-blur-md transition-colors border border-white/10"
                >
                  <Download size={20} />
                </button>
                <button 
                  onClick={handlePrint}
                  title="Print Profile"
                  className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-xl backdrop-blur-md transition-colors border border-white/10"
                >
                  <FileText size={20} />
                </button>
              </div>
            </div>

            {/* Profile Grid */}
            <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8 print:p-0">
              {/* Personal Details */}
              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-[2px] mb-4">Personal Details</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Date of Birth</p>
                      <p className="font-bold text-slate-800">{formatDisplayDate(activeStudent.dob)}</p>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Age</p>
                      <p className="font-bold text-slate-800">{calculateAge(activeStudent.dob)} Years</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100">
                    <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center shrink-0">
                      <User size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase font-bold">Father's Name</p>
                      <p className="font-bold text-slate-800">{activeStudent.fatherName || 'Not specified'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100">
                    <div className="w-10 h-10 bg-pink-50 text-pink-600 rounded-xl flex items-center justify-center shrink-0">
                      <User size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase font-bold">Mother's Name</p>
                      <p className="font-bold text-slate-800">{activeStudent.motherName || 'Not specified'}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-6">
                 <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-[2px] mb-4">Contact Info</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-blue-50/50 border border-blue-100">
                      <div className="w-10 h-10 bg-blue-500 text-white rounded-xl flex items-center justify-center shrink-0">
                        <Phone size={20} />
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-500 uppercase font-bold">Primary Mobile</p>
                        <p className="font-bold text-slate-800">{activeStudent.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100">
                      <div className="w-10 h-10 bg-slate-100 text-slate-600 rounded-xl flex items-center justify-center shrink-0">
                        <Phone size={20} />
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-500 uppercase font-bold">Alternate Mobile</p>
                        <p className="font-bold text-slate-800">{activeStudent.altPhone || 'Not specified'}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 p-4 rounded-2xl border border-slate-100">
                      <div className="w-10 h-10 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center shrink-0">
                        <MapPin size={20} />
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-500 uppercase font-bold">Residential Address</p>
                        <p className="font-bold text-slate-800 leading-relaxed">{activeStudent.address || 'Not specified'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Additional Notes */}
              <div className="md:col-span-2">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-[2px] mb-4">Academic & Personal Notes</h4>
                <div className="p-6 bg-slate-50 border border-slate-200 rounded-3xl relative">
                  <Info className="absolute top-6 right-6 text-slate-300 print:hidden" size={24} />
                  {activeStudent.notes ? (
                    <p className="text-slate-700 leading-relaxed italic">"{activeStudent.notes}"</p>
                  ) : (
                    <p className="text-slate-400 italic">No notes added for this student.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-12 text-center">
            <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6">
              <IdCard size={48} strokeWidth={1} />
            </div>
            <h3 className="text-2xl font-bold text-slate-700 mb-2">Select a Student</h3>
            <p className="max-w-md">Pick a student from the directory on the left to view their complete biodata profile and academic history.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Biodata;
