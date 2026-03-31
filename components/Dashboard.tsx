import React, { useMemo } from 'react';
import { Employee } from '../types';

interface DashboardProps {
  employees: Employee[];
}

const StatCard: React.FC<{ title: string; value: string | number; icon: string; color: string; delay?: string }> = ({ title, value, icon, color, delay = '' }) => (
    <div className={`relative flex flex-col gap-4 rounded-2xl p-6 bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-gray-800 glass hover-lift slide-up overflow-hidden ${delay}`}>
        <div className={`absolute top-0 right-0 w-32 h-32 ${color} opacity-10 rounded-full blur-3xl -translate-y-10 translate-x-10`}></div>
        <div className="flex justify-between items-start z-10">
            <p className="text-gray-600 dark:text-gray-400 text-sm font-bold uppercase tracking-wide">{title}</p>
            <div className={`flex items-center justify-center w-12 h-12 rounded-xl text-white shadow-lg ${color}`}>
                <span className="material-symbols-outlined text-2xl">{icon}</span>
            </div>
        </div>
        <p className="text-gray-900 dark:text-white text-4xl font-black tracking-tight z-10">{value}</p>
    </div>
);

const DepartmentChart: React.FC<{ data: { [key: string]: number } }> = ({ data }) => {
    const maxCount = Math.max(...(Object.values(data) as number[]), 1);
    const departments = Object.keys(data);

    return (
        <div className="lg:col-span-2 flex flex-col gap-6 rounded-2xl p-8 bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-gray-800 glass slide-up delay-300">
            <h2 className="text-gray-900 dark:text-white text-xl font-black tracking-tight">Department Distribution</h2>
            <div className="flex flex-col min-h-[300px] flex-1 justify-end">
                <div className="flex items-end justify-between gap-4 h-64 border-b border-gray-200 dark:border-gray-800 pb-4">
                    {departments.map((dept, i) => (
                        <div key={dept} className="flex flex-col items-center justify-end w-full group h-full">
                            <div 
                                className="w-full max-w-[4rem] rounded-t-xl bg-gradient-to-t from-primary/50 to-primary transition-all duration-500 group-hover:from-primary/70 group-hover:to-primary-hover relative" 
                                style={{ height: `${(data[dept] / maxCount) * 100}%`, animationDelay: `${i * 100}ms` }}
                            >
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black dark:bg-white text-white dark:text-black text-xs font-bold py-1 px-2 rounded-md z-10">
                                    {data[dept]}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="flex items-start justify-between gap-4 pt-4 mt-2">
                     {departments.map(dept => (
                        <p key={dept} className="text-gray-500 dark:text-gray-400 text-xs font-bold text-center w-full truncate px-1 uppercase tracking-wider">{dept}</p>
                    ))}
                </div>
            </div>
        </div>
    );
};

const RecentHires: React.FC<{ employees: Employee[] }> = ({ employees }) => {
    const recentHires = employees.slice(-5).reverse();
    return (
        <div className="flex flex-col gap-6 rounded-2xl p-8 bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-gray-800 glass slide-up delay-300">
            <div className="flex items-center justify-between">
                <h2 className="text-gray-900 dark:text-white text-xl font-black tracking-tight">Recent Hires</h2>
                <button className="text-primary text-sm font-bold hover:text-primary-hover">View All</button>
            </div>
            <div className="flex flex-col gap-4 mt-2">
                {recentHires.map((employee, i) => (
                    <div key={employee.id} className="flex items-center gap-4 group p-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 rounded-xl transition-colors cursor-pointer" style={{ animationDelay: `${i * 50}ms` }}>
                        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary font-black text-lg group-hover:scale-110 transition-transform">
                            {employee.name.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-gray-900 dark:text-white truncate">{employee.name}</p>
                            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 truncate">{employee.position}</p>
                        </div>
                        <div className="text-gray-400 group-hover:text-primary transition-colors">
                            <span className="material-symbols-outlined">chevron_right</span>
                        </div>
                    </div>
                ))}
            </div>
            {recentHires.length === 0 && (
                 <div className="flex flex-col items-center justify-center py-10 text-gray-400">
                    <span className="material-symbols-outlined text-4xl mb-2">person_add_disabled</span>
                    <p className="text-sm font-medium text-gray-500">No recent hires</p>
                </div>
            )}
        </div>
    );
};


const Dashboard: React.FC<DashboardProps> = ({ employees }) => {
    const today = new Date().toISOString().split('T')[0];

    const { presentToday, onLeave } = useMemo(() => {
        let present = 0;
        let leave = 0;
        employees.forEach(emp => {
            const todayRecord = emp.attendance.find(rec => rec.date === today);
            if (todayRecord?.status === 'Present') {
                present++;
            } else if (todayRecord?.status === 'Leave') {
                leave++;
            }
        });
        return { presentToday: present, onLeave: leave };
    }, [employees, today]);

    const departmentDistribution = useMemo(() => {
        const distribution: { [key: string]: number } = {
            'Engineering': 0, 'Design': 0, 'Management': 0, 'QA': 0, 'Data': 0, 'Other': 0
        };
        const mapping: { [key: string]: string } = {
            'Developer': 'Engineering', 'Engineer': 'Engineering', 'Architect': 'Engineering',
            'Designer': 'Design',
            'Manager': 'Management', 'Owner': 'Management',
            'Tester': 'QA',
            'Scientist': 'Data',
        };

        employees.forEach(emp => {
            const dept = Object.keys(mapping).find(key => emp.position.includes(key));
            if (dept) {
                distribution[mapping[dept]]++;
            } else {
                distribution['Other']++;
            }
        });
        
        return Object.fromEntries(Object.entries(distribution).filter(([_, value]) => value > 0));

    }, [employees]);

    return (
        <div className="flex flex-col gap-8 max-w-7xl mx-auto w-full">
            <div className="flex items-center justify-between slide-up">
                <div>
                   <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Overview</h1>
                   <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mt-1">Here's what's happening today.</p>
                </div>
                <div className="flex items-center gap-2 bg-surface-light dark:bg-surface-dark px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-800 shadow-sm glass">
                    <span className="material-symbols-outlined text-primary text-xl">calendar_today</span>
                    <span className="text-sm font-bold text-gray-700 dark:text-gray-300">
                        {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                    </span>
                </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard title="Total Employees" value={employees.length} icon="groups" color="bg-primary hover:bg-primary-hover" delay="delay-100" />
                <StatCard title="Present Today" value={presentToday} icon="event_available" color="bg-gray-800 dark:bg-gray-700 hover:bg-black" delay="delay-200" />
                <StatCard title="On Leave" value={onLeave} icon="event_busy" color="bg-red-500 hover:bg-red-600" delay="delay-300" />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <DepartmentChart data={departmentDistribution} />
                <RecentHires employees={employees} />
            </div>
        </div>
    );
};

export default Dashboard;