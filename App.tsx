
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Schedule from './pages/Schedule';
import Attendance from './pages/Attendance';
import AttendanceHistory from './pages/AttendanceHistory';
import Students from './pages/Students';
import Biodata from './pages/Biodata';
import Birthdays from './pages/Birthdays';
import { 
  getStudents, saveStudent, deleteStudent, 
  getSchedule, saveScheduleItem, deleteScheduleItem,
  getAttendance, saveAttendance 
} from './services/storage';
import { Student, ScheduleItem, AttendanceRecord } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [students, setStudents] = useState<Student[]>([]);
  const [schedule, setSchedule] = useState<ScheduleItem[]>([]);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [selectedBiodataId, setSelectedBiodataId] = useState<string | null>(null);

  useEffect(() => {
    refreshData();
  }, []);

  const refreshData = () => {
    setStudents(getStudents());
    setSchedule(getSchedule());
    setAttendance(getAttendance());
  };

  const handleAddStudent = (student: Student) => {
    saveStudent(student);
    refreshData();
  };

  const handleDeleteStudent = (id: string) => {
    if (window.confirm('Are you sure you want to remove this student? All history will be deleted.')) {
      deleteStudent(id);
      refreshData();
    }
  };

  const handleAddSchedule = (item: ScheduleItem) => {
    saveScheduleItem(item);
    refreshData();
  };

  const handleDeleteSchedule = (id: string) => {
    if (window.confirm('Are you sure you want to remove this batch?')) {
      deleteScheduleItem(id);
      refreshData();
    }
  };

  const handleSaveAttendance = (record: AttendanceRecord) => {
    saveAttendance(record);
    refreshData();
  };

  const handleViewBiodata = (id: string) => {
    setSelectedBiodataId(id);
    setActiveTab('biodata');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard students={students} schedule={schedule} onNavigate={setActiveTab} />;
      case 'schedule':
        return <Schedule schedule={schedule} students={students} onAdd={handleAddSchedule} onDelete={handleDeleteSchedule} />;
      case 'attendance':
        return <Attendance students={students} schedule={schedule} attendance={attendance} onSave={handleSaveAttendance} />;
      case 'attendance-history':
        return <AttendanceHistory students={students} schedule={schedule} attendance={attendance} />;
      case 'students':
        return <Students students={students} onAdd={handleAddStudent} onDelete={handleDeleteStudent} onViewBiodata={handleViewBiodata} />;
      case 'biodata':
        return <Biodata students={students} selectedId={selectedBiodataId} />;
      case 'birthdays':
        return <Birthdays students={students} />;
      case 'settings':
        return (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-100 shadow-sm max-w-2xl mx-auto mt-12">
            <h3 className="text-2xl font-bold text-slate-800 mb-2">Settings</h3>
            <p className="text-slate-500 mb-8">Manage your profile, academy details, and system preferences.</p>
            <div className="space-y-4 max-w-md mx-auto">
              <div className="p-4 bg-slate-50 rounded-2xl flex items-center justify-between border border-slate-100">
                <span className="font-bold text-slate-700">App Version</span>
                <span className="text-sm text-slate-500">v1.1.0-attendance</span>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl flex items-center justify-between border border-slate-100">
                <span className="font-bold text-slate-700">Storage Usage</span>
                <span className="text-sm text-blue-600 font-bold">Local (Sync Off)</span>
              </div>
              <button 
                onClick={() => {
                  localStorage.clear();
                  window.location.reload();
                }}
                className="w-full py-4 bg-red-50 text-red-600 font-bold rounded-2xl hover:bg-red-100 transition-colors"
              >
                Clear All Local Data
              </button>
            </div>
          </div>
        );
      default:
        return <Dashboard students={students} schedule={schedule} onNavigate={setActiveTab} />;
    }
  };

  return (
    <Layout activeTab={activeTab} onTabChange={(id) => {
      setActiveTab(id);
      if (id !== 'biodata') setSelectedBiodataId(null);
    }}>
      {renderContent()}
    </Layout>
  );
};

export default App;
