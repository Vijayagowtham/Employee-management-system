import React, { useState, useEffect } from 'react';
import { Employee } from '../types';

interface EmployeeFormProps {
  employeeToEdit: Employee | null;
  onSave: (employee: Employee) => void;
  onCancel: () => void;
}

const EmployeeForm: React.FC<EmployeeFormProps> = ({ employeeToEdit, onSave, onCancel }) => {
  const [employee, setEmployee] = useState<Omit<Employee, 'id' | 'attendance'>>({ name: '', position: '', salary: 0 });

  useEffect(() => {
    if (employeeToEdit) {
      setEmployee(employeeToEdit);
    } else {
      setEmployee({ name: '', position: '', salary: 0 });
    }
  }, [employeeToEdit]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    setEmployee(prev => ({ ...prev, [name]: type === 'number' ? parseFloat(value) || 0 : value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (employeeToEdit) {
      onSave({ ...employeeToEdit, ...employee });
    } else {
      onSave({ ...employee, id: Date.now().toString(), attendance: [] });
    }
  };

  return (
    <div className="relative bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-gray-800 rounded-2xl p-6 md:p-8 w-full max-w-lg shadow-2xl glass slide-up overflow-hidden">
        
        {/* Decorative corner glow */}
        <div className="absolute top-[-20%] right-[-20%] w-64 h-64 bg-primary rounded-full mix-blend-multiply filter blur-[80px] opacity-20 pointer-events-none"></div>

        <div className="flex items-center justify-between mb-8 relative z-10">
            <div>
                <h1 className="text-gray-900 dark:text-white text-2xl font-black tracking-tight">{employeeToEdit ? 'Edit Member' : 'New Member'}</h1>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mt-1">
                    {employeeToEdit ? 'Update the details for this employee.' : 'Add a new member to the directory.'}
                </p>
            </div>
            <button 
                onClick={onCancel}
                className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors group"
            >
                <span className="material-symbols-outlined text-[20px] group-hover:rotate-90 transition-transform">close</span>
            </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6 relative z-10">
            <div className="flex flex-col md:flex-row gap-6">
                <label className="flex flex-col flex-1 gap-2 group">
                    <span className="text-gray-700 dark:text-gray-300 text-sm font-semibold transition-colors group-focus-within:text-primary">Full Name</span>
                    <div className="relative flex items-center w-full">
                      <span className="absolute left-4 text-gray-400 material-symbols-outlined transition-colors group-focus-within:text-primary">badge</span>
                      <input 
                          name="name" 
                          value={employee.name} 
                          onChange={handleChange} 
                          required
                          className="w-full h-12 pl-12 pr-4 bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200" 
                          placeholder="e.g., Jane Doe" 
                      />
                    </div>
                </label>
            </div>

            <div className="flex flex-col md:flex-row gap-6">
                <label className="flex flex-col flex-1 gap-2 group">
                    <span className="text-gray-700 dark:text-gray-300 text-sm font-semibold transition-colors group-focus-within:text-primary">Position</span>
                    <div className="relative flex items-center w-full">
                      <span className="absolute left-4 text-gray-400 material-symbols-outlined transition-colors group-focus-within:text-primary">work</span>
                      <input 
                          name="position" 
                          value={employee.position} 
                          onChange={handleChange} 
                          required
                          className="w-full h-12 pl-12 pr-4 bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200" 
                          placeholder="e.g., Software Engineer" 
                      />
                    </div>
                </label>
            </div>

            <label className="flex flex-col w-full gap-2 group">
                <span className="text-gray-700 dark:text-gray-300 text-sm font-semibold transition-colors group-focus-within:text-primary">Annual Salary ($)</span>
                <div className="relative flex items-center w-full">
                    <span className="absolute left-4 text-gray-400 material-symbols-outlined transition-colors group-focus-within:text-primary">payments</span>
                    <input 
                        name="salary" 
                        type="number"
                        min="0"
                        value={employee.salary || ''} 
                        onChange={handleChange} 
                        required
                        className="w-full h-12 pl-12 pr-4 bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200" 
                        placeholder="e.g., 85000" 
                    />
                </div>
            </label>

            <div className="flex items-center justify-end gap-3 pt-6 mt-2 border-t border-gray-100 dark:border-gray-800">
                <button 
                    type="button" 
                    onClick={onCancel} 
                    className="flex justify-center items-center h-12 px-6 rounded-xl bg-transparent border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-sm font-bold hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                    Cancel
                </button>
                <button 
                    type="submit" 
                    className="flex justify-center items-center h-12 px-8 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-bold shadow-lg shadow-primary/20 transition-all hover-lift gap-2"
                >
                    <span className="material-symbols-outlined text-[18px]">save</span>
                    Confirm
                </button>
            </div>
        </form>
    </div>
  );
};

export default EmployeeForm;
