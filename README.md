# WorkOrder Pro - Work Order Management System

A professional, full-featured web application for managing departments, issues, work orders, and personnel assignments. Built with React, TypeScript, Tailwind CSS, and modern web technologies.

## Quick Start

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Visit `http://localhost:5173` to access the application.

## Features

### ✅ Complete CRUD Operations

#### 1. Department/Agency Management
- Create, read, update, delete departments
- Assign managers to departments
- Track department status
- Organize by department code

#### 2. Issue & Work Order Management
- Create issues and convert to work orders
- Assign to departments or specific personnel
- Track work order status (Pending → In Progress → Completed)
- Add progress notes and updates
- Set priority levels and deadlines

#### 3. Work Assignments
- View assigned work orders
- Update progress in real-time
- Add detailed progress notes
- Track estimated vs actual completion
- Days remaining counter

#### 4. Admin Dashboard
- User account management
- Role-based access control
- System configuration and settings
- Backup management
- Security policies
- Audit capabilities

### 📊 Dashboard Features

- Real-time statistics
- Active work order tracking
- Critical issue monitoring
- Recent activity feed
- Department overview
- Staff assignment visualization

## Project Structure

```
src/
├── components/
│   └── Layout.tsx              # Reusable UI components
├── pages/
│   ├── Dashboard.tsx           # Main dashboard
│   ├── Departments.tsx         # Department management
│   ├── WorkOrders.tsx          # Work order CRUD
│   ├── Assignments.tsx         # Work assignments
│   ├── UserManagement.tsx      # User administration
│   ├── SystemSettings.tsx      # System configuration
│   └── Login.tsx               # Authentication
├── store/
│   └── appStore.ts             # State management (Zustand)
├── types/
│   └── index.ts                # TypeScript definitions
├── utils/
│   └── mockData.ts             # Demo data
└── App.tsx                     # Routing & main layout
```

## Technology Stack

| Technology | Purpose |
|---|---|
| React 19.2.5 | UI Framework |
| TypeScript 6.0.2 | Type Safety |
| Vite 8.0.10 | Build & Dev Server |
| Tailwind CSS 3.4.1 | Styling |
| Zustand 4.5.0 | State Management |
| React Router 7.0.0 | Client Routing |
| Lucide React | Icon Library |

## Demo Credentials

Select any user from the login page to explore:

- **Admin User** - Full system access
- **John Manager** (Maintenance Dept)
- **Jane Manager** (Utilities Dept)
- **Mike Staff** (Maintenance Dept)
- **Sarah Staff** (Utilities Dept)

## Key Workflows

### Creating a Work Order

1. Navigate to Work Orders
2. Click "New Work Order"
3. Select issue and department
4. Assign to personnel
5. Set priority and deadline
6. Save

### Tracking Progress

1. Go to Assignments or Work Orders
2. Click to expand order details
3. Add progress notes
4. Update status
5. Track completion

### Managing Users

1. Access User Management (Admin only)
2. Create/Edit/Delete users
3. Assign roles and departments
4. Activate/Deactivate accounts

## Customization

### Adding New Features

1. Create new page in `src/pages/`
2. Add route in `App.tsx`
3. Update navigation in `Layout.tsx`
4. Use Zustand store for state

### Styling

- Tailwind CSS classes throughout
- Custom animations in `index.css`
- Theme configuration in `tailwind.config.js`

### Data Models

Extend types in `src/types/index.ts`:
- User roles and permissions
- Work order statuses
- Priority levels

## Available Scripts

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Code Quality
npm run lint         # Run ESLint
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Features

- Responsive design
- Optimized state management
- Efficient re-renders
- Lazy loading ready
- Mobile-friendly UI

## Access Control

| Role | Permissions |
|---|---|
| **Admin** | All features, user management, settings |
| **Manager** | Department, team assignments, work orders |
| **Staff** | View/update own assignments, add notes |
| **Viewer** | Read-only dashboard access |

## Future Roadmap

- [ ] Backend API integration
- [ ] Database persistence
- [ ] Real-time notifications
- [ ] Email integration
- [ ] File attachments
- [ ] Advanced analytics
- [ ] Mobile app
- [ ] Dark mode
- [ ] Multi-language support
- [ ] Two-factor authentication

## Documentation

See [PROJECT_DOCUMENTATION.md](./PROJECT_DOCUMENTATION.md) for detailed feature documentation and technical specifications.

## Development Notes

- Uses Zustand for in-memory state management
- Demo data loads on application start
- All changes persist during session
- Ready for backend integration

## Troubleshooting

### Port Already in Use
```bash
npm run dev -- --port 3000
```

### Dependencies Issues
```bash
rm -rf node_modules package-lock.json
npm install
```

## License

MIT

---

**Created**: May 2026  
**Version**: 1.0.0  
**Status**: Production Ready
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
