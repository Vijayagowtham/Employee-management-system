import React, { useState, useMemo } from 'react';
import { Employee } from '../types';
import EmployeeForm from './EmployeeForm';

interface EmployeeListPageProps {
  employees: Employee[];
  setEmployees: React.Dispatch<React.SetStateAction<Employee[]>>;
}

const ITEMS_PER_PAGE = 8;

const EmployeeListPage: React.FC<EmployeeListPageProps> = ({ employees, setEmployees }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredEmployees = useMemo(() => 
    employees.filter(employee =>
      employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.position.toLowerCase().includes(searchTerm.toLowerCase())
    ), [employees, searchTerm]);

  const paginatedEmployees = useMemo(() => {
      const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
      return filteredEmployees.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredEmployees, currentPage]);

  const totalPages = Math.ceil(filteredEmployees.length / ITEMS_PER_PAGE);

  const handleAdd = () => {
    setEditingEmployee(null);
    setIsFormOpen(true);
  };

  const handleEdit = (employee: Employee) => {
    setEditingEmployee(employee);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    if(window.confirm('Are you sure you want to delete this employee?')) {
        setEmployees(employees.filter(emp => emp.id !== id));
    }
  };

  const handleSave = (employee: Employee) => {
    if (editingEmployee) {
      setEmployees(employees.map(emp => (emp.id === employee.id ? employee : emp)));
    } else {
      setEmployees([...employees, { ...employee, id: Date.now().toString(), attendance: [] }]);
    }
    setIsFormOpen(false);
  };

  const renderPagination = () => {
    if (totalPages <= 1) return null;
    return (
        <div className="flex items-center gap-2">
            <button
                onClick={() => setCurrentPage(c => Math.max(1, c-1))}
                disabled={currentPage === 1}
                className="flex items-center justify-center w-8 h-8 rounded-lg border border-gray-200 dark:border-gray-700 bg-surface-light dark:bg-surface-dark text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                aria-label="Previous Page"
            >
                <span className="material-symbols-outlined text-sm">chevron_left</span>
            </button>
            <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }).map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setCurrentPage(i + 1)}
                        className={`w-8 h-8 rounded-lg text-sm font-bold transition-colors ${
                            currentPage === i + 1 
                                ? 'bg-primary text-white shadow-md shadow-primary/20' 
                                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                        }`}
                    >
                        {i + 1}
                    </button>
                ))}
            </div>
            <button
                onClick={() => setCurrentPage(c => Math.min(totalPages, c+1))}
                disabled={currentPage === totalPages}
                className="flex items-center justify-center w-8 h-8 rounded-lg border border-gray-200 dark:border-gray-700 bg-surface-light dark:bg-surface-dark text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                aria-label="Next Page"
            >
                <span className="material-symbols-outlined text-sm">chevron_right</span>
            </button>
        </div>
    );
  }

  return (
    <div className="flex flex-col h-full fade-in max-w-7xl mx-auto w-full">
      {isFormOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm slide-up">
            <EmployeeForm 
                employeeToEdit={editingEmployee} 
                onSave={handleSave} 
                onCancel={() => setIsFormOpen(false)} 
            />
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 slide-up delay-100">
         <div>
             <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Personnel</h1>
             <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mt-1">Manage your team members and their details.</p>
         </div>
      </div>

      <div className="bg-surface-light dark:bg-surface-dark rounded-2xl border border-gray-100 dark:border-gray-800 shadow-xl glass flex flex-col flex-1 overflow-hidden slide-up delay-200">
        
        {/* Header toolbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 border-b border-gray-100 dark:border-gray-800/60 bg-white/50 dark:bg-[#121212]/50">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary">
                <span className="material-symbols-outlined">badge</span>
            </div>
            <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Directory</h3>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest">{employees.length} Members total</p>
            </div>
          </div>
          
          <div className="flex w-full sm:w-auto items-center gap-3">
            <div className="relative flex-1 sm:w-64 group">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">search</span>
              <input 
                className="w-full h-11 pl-10 pr-4 bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-medium text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all shadow-inner" 
                placeholder="Search by name or role..." 
                type="text"
                value={searchTerm}
                onChange={(e) => {setSearchTerm(e.target.value); setCurrentPage(1);}}
              />
            </div>
            
            <button onClick={handleAdd} className="flex items-center gap-2 h-11 px-5 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-bold shadow-lg shadow-primary/20 transition-all hover-lift">
                <span className="material-symbols-outlined text-lg">add</span>
                <span className="hidden sm:inline">Add Member</span>
            </button>
          </div>
        </div>
        
        {/* Table Content */}
        <div className="overflow-x-auto flex-1">
          <table className="min-w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-800/60">
                <th scope="col" className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider bg-gray-50/50 dark:bg-[#121212]/30">Employee Details</th>
                <th scope="col" className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider bg-gray-50/50 dark:bg-[#121212]/30">Position</th>
                <th scope="col" className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider bg-gray-50/50 dark:bg-[#121212]/30">Base Salary</th>
                <th scope="col" className="px-6 py-4 text-right text-xs font-bold text-gray-400 uppercase tracking-wider bg-gray-50/50 dark:bg-[#121212]/30">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800/60">
              {paginatedEmployees.length > 0 ? (
                  paginatedEmployees.map((employee, index) => (
                    <tr key={employee.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors group animate-fadeIn" style={{ animationDelay: `${index * 50}ms` }}>
                      <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-4">
                              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 text-gray-600 dark:text-gray-300 font-bold shadow-sm">
                                  {employee.name.charAt(0)}
                              </div>
                              <div>
                                  <p className="text-sm font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors">{employee.name}</p>
                                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">ID: {employee.id.substring(0, 8)}</p>
                              </div>
                          </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary dark:bg-primary/20 border border-primary/20">
                              {employee.position}
                          </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                          <p className="text-sm font-bold text-gray-700 dark:text-gray-300">
                              ${employee.salary.toLocaleString()}
                          </p>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button 
                                onClick={() => handleEdit(employee)} 
                                className="flex items-center justify-center w-8 h-8 rounded-lg text-gray-500 hover:text-primary hover:bg-primary/10 transition-colors"
                                title="Edit"
                            >
                                <span className="material-symbols-outlined text-[20px]">edit</span>
                            </button>
                            <button 
                                onClick={() => handleDelete(employee.id)} 
                                className="flex items-center justify-center w-8 h-8 rounded-lg text-gray-500 hover:text-destructive hover:bg-destructive/10 transition-colors"
                                title="Delete"
                            >
                                <span className="material-symbols-outlined text-[20px]">delete</span>
                            </button>
                        </div>
                      </td>
                    </tr>
                  ))
              ) : (
                  <tr>
                      <td colSpan={4} className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                          <div className="flex flex-col items-center justify-center">
                              <span className="material-symbols-outlined text-4xl mb-3 text-gray-300 dark:text-gray-600">search_off</span>
                              <p className="text-base font-bold text-gray-900 dark:text-white mb-1">No employees found</p>
                              <p className="text-sm">We couldn't find anything matching "{searchTerm}".</p>
                          </div>
                      </td>
                  </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-100 dark:border-gray-800/60 p-4 bg-gray-50/50 dark:bg-[#121212]/30">
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Showing <span className="font-bold text-gray-900 dark:text-white">{Math.min((currentPage - 1) * ITEMS_PER_PAGE + 1, filteredEmployees.length)}</span> to <span className="font-bold text-gray-900 dark:text-white">{Math.min(currentPage * ITEMS_PER_PAGE, filteredEmployees.length)}</span> of <span className="font-bold text-gray-900 dark:text-white">{filteredEmployees.length}</span> results
            </p>
            {renderPagination()}
        </div>
      </div>
    </div>
  );
};

export default EmployeeListPage;
