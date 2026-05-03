// User & Role Types
export type UserRole = 'admin' | 'manager' | 'staff' | 'viewer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  departmentId?: string;
  active: boolean;
  createdAt: Date;
}

// Department Types
export interface Department {
  id: string;
  name: string;
  code: string;
  description: string;
  managerIds: string[];
  active: boolean;
  createdAt: Date;
}

// Issue Types
export type IssuePriority = 'low' | 'medium' | 'high' | 'critical';
export type IssueStatus = 'open' | 'assigned' | 'in-progress' | 'resolved' | 'closed';

export interface Issue {
  id: string;
  title: string;
  description: string;
  priority: IssuePriority;
  status: IssueStatus;
  reportedBy: string;
  reportedDate: Date;
  location?: string;
  attachments?: string[];
}

// Work Order Types
export type WorkOrderStatus = 'pending' | 'assigned' | 'in-progress' | 'completed' | 'cancelled' | 'archived';

export interface WorkOrder {
  id: string;
  issueId: string;
  departmentId: string;
  assignedTo?: string;
  status: WorkOrderStatus;
  priority: IssuePriority;
  estimatedCompletionDate: Date;
  actualCompletionDate?: Date;
  progressNotes: ProgressNote[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ProgressNote {
  id: string;
  workOrderId: string;
  note: string;
  createdBy: string;
  createdAt: Date;
}

// Assignment Types
export interface Assignment {
  id: string;
  workOrderId: string;
  departmentId: string;
  assignedTo: string;
  startDate: Date;
  estimatedEndDate: Date;
  actualEndDate?: Date;
  status: 'pending' | 'active' | 'completed' | 'cancelled';
}
