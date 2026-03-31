
export interface User {
  email: string;
  name?: string;
  role?: string;
}

export interface AttendanceRecord {
  date: string; // YYYY-MM-DD
  status: 'Present' | 'Absent' | 'Leave';
}

export interface Employee {
  id: string;
  name: string;
  position: string;
  salary: number;
  attendance: AttendanceRecord[];
}