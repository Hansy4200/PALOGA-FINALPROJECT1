import { create } from 'zustand';
import type { User, Department, Issue, WorkOrder } from '../types/index';
import { mockUsers, mockDepartments, mockIssues, mockWorkOrders } from '../utils/mockData';

interface AppStore {
  // Auth
  currentUser: User | null;
  setCurrentUser: (user: User) => void;
  logout: () => void;

  // Users
  users: User[];
  updateUser: (user: User) => void;
  deleteUser: (userId: string) => void;
  addUser: (user: User) => void;

  // Departments
  departments: Department[];
  updateDepartment: (department: Department) => void;
  deleteDepartment: (deptId: string) => void;
  addDepartment: (department: Department) => void;

  // Issues
  issues: Issue[];
  updateIssue: (issue: Issue) => void;
  deleteIssue: (issueId: string) => void;
  addIssue: (issue: Issue) => void;

  // Work Orders
  workOrders: WorkOrder[];
  updateWorkOrder: (workOrder: WorkOrder) => void;
  deleteWorkOrder: (woId: string) => void;
  addWorkOrder: (workOrder: WorkOrder) => void;
}

export const useAppStore = create<AppStore>((set) => ({
  // Auth
  currentUser: mockUsers[0],
  setCurrentUser: (user) => set({ currentUser: user }),
  logout: () => set({ currentUser: null }),

  // Users
  users: mockUsers,
  addUser: (user) =>
    set((state) => ({
      users: [...state.users, user],
    })),
  updateUser: (user) =>
    set((state) => ({
      users: state.users.map((u) => (u.id === user.id ? user : u)),
    })),
  deleteUser: (userId) =>
    set((state) => ({
      users: state.users.filter((u) => u.id !== userId),
    })),

  // Departments
  departments: mockDepartments,
  addDepartment: (department) =>
    set((state) => ({
      departments: [...state.departments, department],
    })),
  updateDepartment: (department) =>
    set((state) => ({
      departments: state.departments.map((d) => (d.id === department.id ? department : d)),
    })),
  deleteDepartment: (deptId) =>
    set((state) => ({
      departments: state.departments.filter((d) => d.id !== deptId),
    })),

  // Issues
  issues: mockIssues,
  addIssue: (issue) =>
    set((state) => ({
      issues: [...state.issues, issue],
    })),
  updateIssue: (issue) =>
    set((state) => ({
      issues: state.issues.map((i) => (i.id === issue.id ? issue : i)),
    })),
  deleteIssue: (issueId) =>
    set((state) => ({
      issues: state.issues.filter((i) => i.id !== issueId),
    })),

  // Work Orders
  workOrders: mockWorkOrders,
  addWorkOrder: (workOrder) =>
    set((state) => ({
      workOrders: [...state.workOrders, workOrder],
    })),
  updateWorkOrder: (workOrder) =>
    set((state) => ({
      workOrders: state.workOrders.map((wo) => (wo.id === workOrder.id ? workOrder : wo)),
    })),
  deleteWorkOrder: (woId) =>
    set((state) => ({
      workOrders: state.workOrders.filter((wo) => wo.id !== woId),
    })),
}));
