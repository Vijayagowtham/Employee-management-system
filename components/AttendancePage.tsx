import React, { useState, useMemo } from 'react';
import { Employee } from '../types';

interface AttendancePageProps {
  employees: Employee[];
  onMarkAttendance: (employeeId: string, status: 'Present' | 'Absent' | 'Leave', date: string) => void;
}

const AttendancePage: React.FC<AttendancePageProps> = ({ employees, onMarkAttendance }) => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEmployees = useMemo(() =>
    employees.filter(employee =>
      employee.name.toLowerCase().includes(searchTerm.toLowerCase())
    ), [employees, searchTerm]);

  const dailyStats = useMemo(() => {
    let present = 0;
    let absent = 0;
    let onLeave = 0;
    employees.forEach(emp => {
      const attendanceRecord = emp.attendance.find(a => a.date === selectedDate);
      if (attendanceRecord) {
        if (attendanceRecord.status === 'Present') present++;
        else if (attendanceRecord.status === 'Absent') absent++;
        else if (attendanceRecord.status === 'Leave') onLeave++;
      }
    });
    return { present, absent, onLeave };
  }, [employees, selectedDate]);
  
  const getEmployeeStatusForDate = (employee: Employee) => {
    return employee.attendance.find(a => a.date === selectedDate)?.status;
  }

  const getStatusButtonClasses = (buttonStatus: 'Present' | 'Absent' | 'Leave', employeeStatus?: 'Present' | 'Absent' | 'Leave') => {
    const isActive = buttonStatus === employeeStatus;
    let baseStyles = "flex-1 flex items-center justify-center gap-2 rounded-xl py-2 px-3 text-xs sm:text-sm font-bold transition-all duration-300 ";
    
    if (!isActive) {
        return baseStyles + "text-gray-500 dark:text-gray-400 hover:bg-white dark:hover:bg-gray-800 hover:shadow-sm";
    }

    switch (buttonStatus) {
        case 'Present': return baseStyles + "bg-gray-900 text-white dark:bg-white dark:text-black shadow-md"; // using black/white logic
        case 'Absent': return baseStyles + "bg-destructive text-white shadow-md shadow-destructive/20";
        case 'Leave': return baseStyles + "bg-primary text-white shadow-md shadow-primary/20";
        default: return baseStyles;
    }
  }

  return (
    <div className="flex flex-col gap-6 max-w-7xl mx-auto w-full fade-in">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 slide-up">
            <div>
                <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Attendance</h1>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mt-1">Track and manage daily attendance records.</p>
            </div>
            <div className="relative group">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors z-10">calendar_month</span>
                <input 
                    type="date" 
                    value={selectedDate} 
                    onChange={e => setSelectedDate(e.target.value)}
                    className="h-11 pl-10 pr-4 w-48 sm:w-auto bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-800 rounded-xl text-gray-900 dark:text-white text-sm font-bold focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all shadow-sm glass cursor-pointer"
                />
            </div>
        </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 slide-up delay-100">
            <div className="relative flex flex-col gap-2 rounded-2xl p-6 bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-gray-800 shadow-sm glass overflow-hidden hover-lift">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gray-900 dark:bg-white opacity-5 rounded-full blur-2xl -translate-y-8 translate-x-8"></div>
                <p className="text-gray-500 dark:text-gray-400 text-sm font-bold uppercase tracking-wide">Total Present</p>
                <div className="flex items-end gap-3 z-10">
                    <p className="text-gray-900 dark:text-white text-4xl font-black tracking-tight">{dailyStats.present}</p>
                    <span className="material-symbols-outlined text-gray-900 dark:text-white mb-1">how_to_reg</span>
                </div>
            </div>
            
            <div className="relative flex flex-col gap-2 rounded-2xl p-6 bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-gray-800 shadow-sm glass overflow-hidden hover-lift">
                <div className="absolute top-0 right-0 w-24 h-24 bg-destructive opacity-10 rounded-full blur-2xl -translate-y-8 translate-x-8"></div>
                <p className="text-gray-500 dark:text-gray-400 text-sm font-bold uppercase tracking-wide">Total Absent</p>
                <div className="flex items-end gap-3 z-10">
                    <p className="text-destructive text-4xl font-black tracking-tight">{dailyStats.absent}</p>
                    <span className="material-symbols-outlined text-destructive mb-1">person_off</span>
                </div>
            </div>
            
            <div className="relative flex flex-col gap-2 rounded-2xl p-6 bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-gray-800 shadow-sm glass overflow-hidden hover-lift">
                 <div className="absolute top-0 right-0 w-24 h-24 bg-primary opacity-10 rounded-full blur-2xl -translate-y-8 translate-x-8"></div>
                <p className="text-gray-500 dark:text-gray-400 text-sm font-bold uppercase tracking-wide">On Leave</p>
                <div className="flex items-end gap-3 z-10">
                    <p className="text-primary text-4xl font-black tracking-tight">{dailyStats.onLeave}</p>
                    <span className="material-symbols-outlined text-primary mb-1">flight_takeoff</span>
                </div>
            </div>
      </div>
      
      <div className="bg-surface-light dark:bg-surface-dark rounded-2xl border border-gray-100 dark:border-gray-800 shadow-xl glass flex flex-col flex-1 overflow-hidden slide-up delay-200">
        <div className="flex flex-wrap items-center justify-between gap-4 p-6 border-b border-gray-100 dark:border-gray-800/60 bg-white/50 dark:bg-[#121212]/50">
          <div className="flex items-center gap-3">
             <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gray-900/5 text-gray-900 dark:bg-white/10 dark:text-white">
                <span className="material-symbols-outlined">checklist</span>
             </div>
             <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Attendance Register</h3>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest">{filteredEmployees.length} Records</p>
             </div>
          </div>
          <div className="relative min-w-[250px] group">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">search</span>
            <input 
              className="w-full h-11 pl-10 pr-4 bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-medium text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all shadow-inner" 
              placeholder="Search by name..." 
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-800/60">
                <th scope="col" className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider bg-gray-50/50 dark:bg-[#121212]/30">Employee Detail</th>
                <th scope="col" className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider bg-gray-50/50 dark:bg-[#121212]/30">Employee ID</th>
                <th scope="col" className="px-6 py-4 text-center text-xs font-bold text-gray-400 uppercase tracking-wider bg-gray-50/50 dark:bg-[#121212]/30">Status Tracking</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800/60">
              {filteredEmployees.length > 0 ? (
                  filteredEmployees.map((employee, index) => {
                  const status = getEmployeeStatusForDate(employee);
                  return (
                    <tr key={employee.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors animate-fadeIn" style={{ animationDelay: `${index * 30}ms` }}>
                        <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-3">
                                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 font-bold text-xs">
                                  {employee.name.charAt(0)}
                                </div>
                                <span className="font-bold text-gray-900 dark:text-white text-sm">{employee.name}</span>
                            </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                            <span className="font-mono text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">{employee.id.substring(0, 8)}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex justify-center p-1.5 gap-1 rounded-2xl bg-gray-100/80 dark:bg-gray-900/80 w-full max-w-sm mx-auto border border-gray-200/50 dark:border-gray-800 shadow-inner">
                                <button onClick={() => onMarkAttendance(employee.id, 'Present', selectedDate)} className={getStatusButtonClasses('Present', status)}>
                                    <span className="material-symbols-outlined text-[18px]">check_circle</span>
                                    Present
                                </button>
                                <button onClick={() => onMarkAttendance(employee.id, 'Absent', selectedDate)} className={getStatusButtonClasses('Absent', status)}>
                                    <span className="material-symbols-outlined text-[18px]">cancel</span>
                                    Absent
                                </button>
                                <button onClick={() => onMarkAttendance(employee.id, 'Leave', selectedDate)} className={getStatusButtonClasses('Leave', status)}>
                                    <span className="material-symbols-outlined text-[18px]">beach_access</span>
                                    Leave
                                </button>
                            </div>
                        </td>
                    </tr>
                )})
              ) : (
                 <tr>
                    <td colSpan={3} className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                        <div className="flex flex-col items-center justify-center">
                            <span className="material-symbols-outlined text-4xl mb-3 text-gray-300 dark:text-gray-600">person_search</span>
                            <p className="text-base font-bold text-gray-900 dark:text-white mb-1">No personnel found</p>
                            <p className="text-sm">No employees match your search criteria.</p>
                        </div>
                    </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AttendancePage;
