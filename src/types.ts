export type Role = 'journalists' | 'cameramen' | 'technicians' | 'editors' | 'coordinators' | 'drivers';

export type TaskStatus = 'scheduled' | 'in_progress' | 'completed' | 'cancelled';

export type TaskType = 'news' | 'video' | 'live' | 'spot' | 'documentary' | 'voxpop' | 'podcast' | 'tiktok';

export type Language = 'amharic' | 'oromo' | 'somali' | 'english';

export type Sector = 'mayor_office' | 'health' | 'education' | 'trade_industry' | 'construction' | 'police' | 'youth_sport' | 'general_admin';

export interface StaffMember {
  id: string;
  name: string;
  role: Role;
  phone: string;
  languages: Language[];
  faydaId?: string;
  status: 'available' | 'on_duty' | 'on_leave';
  avatarInitials: string;
  colorClass: string;
  totalTasksAssigned?: number;
}

export interface Vehicle {
  id: string;
  name: string;
  plateNumber: string;
  driverName: string;
  type: 'minibus' | 'pickup' | 'sedan' | 'service';
  status: 'available' | 'assigned' | 'maintenance';
}

export interface TaskAssignment {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD or Amharic date string
  time: string; // e.g. "ጠዋት 2:00"
  venue: string;
  sector: Sector;
  description?: string;
  status: TaskStatus;
  
  // Assigned personnel IDs or Names
  journalists: string[];
  cameramen: string[];
  technicians: string[];
  editors: string[];
  coordinators: string[];
  
  // Logistics
  driverName: string;
  vehicleName: string;
  
  // Requirements
  taskTypes: TaskType[];
  languages: Language[];
  
  notes?: string;
  createdBy: string;
  createdAt: string;
  rawTelegramMessage?: string;
}

export interface PublicOpinionPoll {
  id: string;
  title: string;
  category: string;
  responsesCount: number;
  date: string;
  link: string;
}
