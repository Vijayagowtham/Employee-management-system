import React, { useState, useEffect } from 'react';
import { User, Employee } from './types';
import Login from './components/Login';
import SignUp from './components/SignUp';
import Dashboard from './components/Dashboard';
import EmployeeListPage from './components/EmployeeListPage';
import AttendancePage from './components/AttendancePage';
import SideNav from './components/SideNav';
import TopNav from './components/TopNav';
import UserProfilePage from './components/UserProfilePage';

type View = 'dashboard' | 'employees' | 'attendance' | 'profile';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authView, setAuthView] = useState<'login' | 'signup'>('login');
  const [mainView, setMainView] = useState<View>('dashboard');
  const [employees, setEmployees] = useState<Employee[]>([]);

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
    const storedEmployees = localStorage.getItem('employees');
    if (storedEmployees) {
      setEmployees(JSON.parse(storedEmployees));
    } else {
      const dummyEmployees: Employee[] = [
        { id: '1', name: 'John Doe', position: 'Frontend Developer', salary: 80000, attendance: [{date: '2024-07-28', status: 'Present'}] },
        { id: '2', name: 'Jane Smith', position: 'Backend Developer', salary: 95000, attendance: [{date: '2024-07-28', status: 'Present'}] },
        { id: '3', name: 'Peter Jones', position: 'UI/UX Designer', salary: 75000, attendance: [{date: '2024-07-28', status: 'Absent'}] },
        { id: '4', name: 'Alice Williams', position: 'Project Manager', salary: 105000, attendance: [] },
        { id: '5', name: 'Bob Brown', position: 'DevOps Engineer', salary: 98000, attendance: [] },
        { id: '6', name: 'Charlie Davis', position: 'QA Tester', salary: 65000, attendance: [] },
        { id: '7', name: 'Diana Miller', position: 'Data Scientist', salary: 110000, attendance: [] },
        { id: '8', name: 'Ethan Wilson', position: 'Mobile Developer', salary: 90000, attendance: [] },
        { id: '9', name: 'Fiona Garcia', position: 'Product Owner', salary: 102000, attendance: [] },
        { id: '10', name: 'George Martinez', position: 'System Architect', salary: 120000, attendance: [] },
      ];
      setEmployees(dummyEmployees);
      localStorage.setItem('employees', JSON.stringify(dummyEmployees));
    }
  }, []);
  
  useEffect(() => {
      localStorage.setItem('employees', JSON.stringify(employees));
  }, [employees]);
  
  const handleLogin = (user: User) => {
    localStorage.setItem('currentUser', JSON.stringify(user));
    setCurrentUser(user);
  };

  const handleSignUp = (user: User & { password?: string }) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const newUserForStorage = {
        email: user.email,
        password: user.password,
        name: user.email.split('@')[0],
        role: 'Employee'
    };
    users.push(newUserForStorage);
    localStorage.setItem('users', JSON.stringify(users));
    
    const newUserForSession: User = {
        email: newUserForStorage.email,
        name: newUserForStorage.name,
        role: newUserForStorage.role
    };
    handleLogin(newUserForSession);
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
    setAuthView('login');
  };

  const handleUpdateUser = (updatedUser: User) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex((u: User) => u.email === updatedUser.email);
    if (userIndex > -1) {
      const oldUser = users[userIndex];
      users[userIndex] = { ...oldUser, ...updatedUser };
      localStorage.setItem('users', JSON.stringify(users));
    }
    
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    setCurrentUser(updatedUser);
  };

  const handleMarkAttendance = (employeeId: string, status: 'Present' | 'Absent' | 'Leave', date: string) => {
    setEmployees(prevEmployees => {
      const updatedEmployees = prevEmployees.map(emp => {
        if (emp.id === employeeId) {
          const newAttendance = [...emp.attendance];
          const todayRecordIndex = newAttendance.findIndex(rec => rec.date === date);

          if (todayRecordIndex > -1) {
            newAttendance[todayRecordIndex].status = status;
          } else {
            newAttendance.push({ date, status });
          }
          return { ...emp, attendance: newAttendance };
        }
        return emp;
      });
      return updatedEmployees;
    });
  };

  const renderMainView = () => {
    switch (mainView) {
      case 'dashboard':
        return <Dashboard employees={employees} />;
      case 'employees':
        return <EmployeeListPage employees={employees} setEmployees={setEmployees} />;
      case 'attendance':
        return <AttendancePage employees={employees} onMarkAttendance={handleMarkAttendance} />;
      case 'profile':
        return <UserProfilePage currentUser={currentUser!} onUpdateUser={handleUpdateUser} />;
      default:
        return <Dashboard employees={employees} />;
    }
  }

  const getTitleForView = (view: View) => {
    switch(view) {
        case 'dashboard': return 'Dashboard';
        case 'employees': return 'Employee List';
        case 'attendance': return 'Attendance';
        case 'profile': return 'Profile Settings';
        default: return 'Dashboard';
    }
  }

  if (!currentUser) {
    switch (authView) {
      case 'login':
        return <Login onLogin={handleLogin} onSwitchToSignUp={() => setAuthView('signup')} />;
      case 'signup':
        return <SignUp onSignUp={handleSignUp} onSwitchToLogin={() => setAuthView('login')} />;
      default:
        return <Login onLogin={handleLogin} onSwitchToSignUp={() => setAuthView('signup')} />;
    }
  }

  return (
    <div className="flex min-h-screen">
      <SideNav 
        activeView={mainView}
        onNavigate={(view) => setMainView(view)}
        onLogout={handleLogout}
        currentUser={currentUser}
      />
      <main className="flex flex-col flex-1">
        <TopNav title={getTitleForView(mainView)} />
        <div className="flex-1 p-6 lg:p-10 bg-background-light dark:bg-background-dark">
            {renderMainView()}
        </div>
      </main>
    </div>
  );
};

export default App;