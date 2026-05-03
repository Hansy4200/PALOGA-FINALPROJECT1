# WorkOrder Pro - Work Order Management System

A professional, modern web application for managing departments, issues, work orders, and user roles. Built with React, TypeScript, and Tailwind CSS.

## Features

### 1. **Department/Agency Management**
- **Create**: Assign issues and generate work orders by department
- **Read**: View all departments with manager assignments
- **Update**: Manage department details and assigned personnel
- **Delete**: Archive or remove departments
- Assign multiple managers to departments
- Track department status (Active/Inactive)

### 2. **Issue Assignment & Work Order Management**
- **Create**: Assign reported issues to departments or specific staff
- **Read**: View active assignments, assigned personnel, and completion dates
- **Update**: Reassign work orders, track progress, update target dates
- **Delete**: Cancel or archive work orders
- Priority levels: Low, Medium, High, Critical
- Status tracking: Pending → Assigned → In Progress → Completed
- Progress notes and historical tracking
- Estimated and actual completion dates

### 3. **Admin Dashboard**
- **User Role & Access Management**
  - Create, read, update, delete user accounts
  - Assign roles: Admin, Manager, Staff, Viewer
  - Department-based access control
  - User activation/deactivation
  
- **System Settings**
  - Application configuration
  - Backup and maintenance settings
  - Security policies
  - Notification preferences
  - System information and version tracking

### 4. **Dashboard & Reporting**
- Real-time statistics and metrics
- Active vs completed work orders
- Critical issues tracking
- Department and staff overview
- Recent activity feed

### 5. **Work Assignments**
- View assigned work orders
- Track progress with notes
- Update status and completion dates
- Priority-based sorting
- Days remaining calculation

## Project Structure

```
src/
├── components/
│   └── Layout.tsx           # Header, Sidebar, shared components
├── pages/
│   ├── Dashboard.tsx        # Main dashboard
│   ├── Departments.tsx      # Department management
│   ├── WorkOrders.tsx       # Work order management
│   ├── Assignments.tsx      # Work assignments
│   ├── UserManagement.tsx   # User CRUD
│   ├── SystemSettings.tsx   # Admin settings
│   └── Login.tsx            # Authentication
├── store/
│   └── appStore.ts          # Zustand state management
├── types/
│   └── index.ts             # TypeScript types
├── utils/
│   └── mockData.ts          # Demo data
├── App.tsx                  # Main routing
├── main.tsx                 # Entry point
└── index.css                # Tailwind & global styles
```

## Technology Stack

- **Frontend Framework**: React 19.2.5
- **Language**: TypeScript 6.0.2
- **Build Tool**: Vite 8.0.10
- **Styling**: Tailwind CSS 3.4.1
- **State Management**: Zustand 4.5.0
- **Routing**: React Router DOM 7.0.0
- **Icons**: Lucide React 0.408.0

## Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Install dependencies**
```bash
npm install
```

2. **Start development server**
```bash
npm run dev
```

3. **Build for production**
```bash
npm run build
```

4. **Run linting**
```bash
npm run lint
```

## Demo Users

The application comes with pre-configured demo users:

| Name | Email | Role | Department |
|------|-------|------|-----------|
| Admin User | admin@example.com | Admin | - |
| John Manager | john@example.com | Manager | Maintenance |
| Jane Manager | jane@example.com | Manager | Utilities |
| Mike Staff | mike@example.com | Staff | Maintenance |
| Sarah Staff | sarah@example.com | Staff | Utilities |

Simply select a user on the login page to start exploring the system.

## Access Control

### Admin
- Full system access
- User management
- System settings
- Department management
- All work orders and assignments

### Manager
- Department management
- View team work orders
- Assign staff to work orders
- Track team progress

### Staff
- View assigned work orders
- Update progress and status
- Add progress notes

### Viewer
- Read-only access to dashboards

## Key Features

### Work Order Lifecycle
1. **Create** - Report an issue
2. **Assign** - Assign to department/staff
3. **Track** - Monitor progress
4. **Complete** - Mark as done with notes
5. **Archive** - Maintain historical records

### Priority System
- **Critical** - Immediate action required
- **High** - Within 24 hours
- **Medium** - Within 48 hours
- **Low** - Within 1 week

### Status Tracking
- **Pending** - Awaiting assignment
- **Assigned** - Assigned to staff
- **In Progress** - Work has started
- **Completed** - Work finished
- **Cancelled** - No longer needed
- **Archived** - Historical records

## Data Management

All data is stored in-memory using Zustand state management for this demo. In production, implement:
- Backend API integration
- Database persistence
- Real-time synchronization
- Audit logging

## Customization

### Adding New Roles
Edit `src/types/index.ts`:
```typescript
export type UserRole = 'admin' | 'manager' | 'staff' | 'viewer' | 'newRole';
```

### Extending Work Order Fields
Modify `WorkOrder` interface in `src/types/index.ts`

### Styling
- Tailwind CSS classes in components
- Custom styles in `src/index.css`
- Theme customization in `tailwind.config.js`

## Performance Considerations

- React.StrictMode enabled for development
- Lazy loading of pages with code splitting
- Optimized re-renders with Zustand
- Responsive design for mobile/tablet/desktop

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- [ ] Real-time notifications
- [ ] File attachment support
- [ ] Email integration
- [ ] Advanced reporting and analytics
- [ ] Mobile app (React Native)
- [ ] API documentation
- [ ] Unit and integration tests
- [ ] Dark mode theme
- [ ] Multi-language support
- [ ] Two-factor authentication

## License

MIT

## Support

For issues or feature requests, please contact the development team.

---

**Version**: 1.0.0  
**Last Updated**: May 2026
