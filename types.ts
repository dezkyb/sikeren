export enum LecturerStatus {
  Available = "Tatap Muka (Offline)",
  Busy = "Daring (Online)",
  Offline = "Tidak Hadir",
}

export enum UserRole {
  Admin = 'admin',
  Student = 'student',
}

export interface User {
  fullName: string;
  email: string;
  username: string;
  password: string; // In a real app, this would be hashed
  role: UserRole;
}


export interface Lecturer {
  id: number;
  name: string;
  title: string;
  photoUrl: string;
  status: LecturerStatus;
  email: string;
  phone: string;
  isArchived?: boolean;
}

export interface ScheduledLecturer extends Lecturer {
  time: string;
  room: string;
}

// FIX: Define and export ScheduleEntry for strongly-typed schedule data.
export interface ScheduleEntry {
  lecturerId: number;
  time: string;
  room: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface Assignment {
  title: string;
  description: string;
  dueDate: string;
}