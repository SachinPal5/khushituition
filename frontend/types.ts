export interface User {
  id: string;
  email: string;
  role: 'admin' | 'student';
  name?: string;
}

export interface Student {
  id: number;
  name: string;
  email: string;
  class: string;
  phone: string;
  status: 'active' | 'inactive';
}

export interface AttendanceRecord {
  id: number;
  studentId: number;
  date: string;
  present: boolean;
}

export interface FeeRecord {
  id: number;
  studentId: number;
  amount: number;
  dueDate: string;
  paid: boolean;
}

