# Getting Started with WorkOrder Pro

## Installation (5 minutes)

### Prerequisites
- Node.js 16+ installed
- npm 7+ installed
- Modern web browser

### Quick Setup

#### Option 1: Windows Users
```bash
# Double-click setup.bat
# Or run in PowerShell:
.\setup.bat
```

#### Option 2: macOS/Linux Users
```bash
# Run setup script
chmod +x setup.sh
./setup.sh

# Or manual setup
npm install
npm run build
```

#### Option 3: Manual Setup (All Platforms)
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open browser to http://localhost:5173
```

---

## Your First Login

### Step 1: Open Application
Navigate to `http://localhost:5173` in your browser.

### Step 2: Select User
Choose a demo user from the dropdown:
- **Admin User** - Full system access (recommended for first login)
- **John Manager** - Manage Maintenance department
- **Jane Manager** - Manage Utilities department
- **Mike Staff** - Staff member in Maintenance
- **Sarah Staff** - Staff member in Utilities

### Step 3: Click Login
You're in! No password required for demo.

---

## Understanding the Interface

### Header
- **Logo & Title** - WorkOrder Pro branding
- **User Info** - Shows current logged-in user and role
- **Logout Button** - Sign out when done

### Sidebar (Desktop)
- **Dashboard** - Home page with stats
- **Departments** - Manage departments
- **Work Orders** - View all work orders
- **Assignments** - View your work
- **Admin Settings** (admin only) - User management
- **System Settings** (admin only) - Configuration

### Mobile
Sidebar collapses into menu button (☰) on smaller screens.

---

## Common Tasks

### 1. Viewing the Dashboard

**What to see:**
- Statistics cards (active work orders, completed, issues)
- Recent work orders table
- System statistics

**How to get here:**
1. After login, you're automatically on Dashboard
2. Or click "Dashboard" in sidebar

### 2. Creating a Work Order (Manager/Admin)

**Steps:**
1. Click "Work Orders" in sidebar
2. Click "New Work Order" button
3. Select an issue from dropdown
4. Choose a department
5. Assign to personnel (optional)
6. Set priority and deadline
7. Click "Create"

**Pro Tip:** You can edit work orders after creation to add progress notes.

### 3. Viewing Your Assignments (Staff)

**Steps:**
1. Click "Assignments" in sidebar
2. See "Active Assignments" section
3. Click to expand any assignment
4. View issue description and progress

**Add Progress:**
1. Type note in "Add a progress note..." field
2. Press Enter or click "Add Note"
3. Note appears with timestamp

### 4. Updating Work Order Status

**As Staff:**
1. Go to Assignments
2. Expand your work order
3. Click status dropdown at bottom
4. Select new status
5. Status updates immediately

**As Manager/Admin:**
1. Go to Work Orders
2. Expand work order
3. Update status, add notes, modify dates
4. Click "Edit" to update

### 5. Managing Departments (Admin)

**View Departments:**
1. Click "Departments" in sidebar
2. See all departments in card grid
3. Click card to see managers

**Create Department:**
1. Click "New Department" button
2. Fill in name and code
3. Add description
4. Select managers (optional)
5. Click "Create"

**Edit Department:**
1. Click "Edit" button on department card
2. Modify details
3. Click "Update"

**Delete Department:**
1. Click "Delete" button on department card
2. Confirm deletion
3. Department removed

### 6. Managing Users (Admin Only)

**Access User Management:**
1. Click "User Management" in sidebar (admin only)
2. See all users in table format

**Filter Users:**
1. Click role filter buttons
2. View users by role (All, Admin, Manager, Staff, Viewer)

**Create User:**
1. Click "New User" button
2. Enter name and email
3. Select role
4. Assign department (optional)
5. Check "Active" box
6. Click "Create"

**Edit User:**
1. Click edit icon (✎) on user row
2. Update details
3. Click "Update"

**Delete User:**
1. Click delete icon (🗑) on user row
2. Confirm deletion
3. User removed

### 7. System Settings (Admin)

**Access Settings:**
1. Click "System Settings" in sidebar (admin only)

**Configure Backup:**
- Toggle "Enable Automatic Backups"
- Select backup frequency
- Click "Create Manual Backup"

**Security Settings:**
- Require 2FA (checkbox)
- Force password reset (button)
- View audit log (button)

**Notifications:**
- Toggle email notifications
- Test notification (button)

**Theme:**
- Light/Dark/Auto mode

---

## Tips & Tricks

### Keyboard Shortcuts
- `Enter` in modal - Submit form
- `Escape` in modal - Close modal
- `Enter` in note field - Add note

### Best Practices

**Work Order Assignment:**
- Always set realistic estimated completion dates
- Add detailed progress notes for accountability
- Update status frequently
- Include location information for field staff

**Department Management:**
- Use clear, consistent naming conventions
- Assign at least one manager per department
- Keep department codes short (3-4 characters)

**User Management:**
- Assign appropriate roles
- Regularly deactivate inactive users
- Use clear naming conventions
- Ensure proper department assignment

### Common Issues

**"No work orders" message:**
- Click "New Work Order" to create one
- No issues are created by default

**Can't access Admin features:**
- Only Admin role has access
- Log in as "Admin User" to test
- Check your role in header

**Page not loading:**
- Check browser console (F12)
- Refresh the page (Ctrl+R or Cmd+R)
- Clear browser cache if stuck

---

## Roles & Permissions

### Admin
✅ Full system access
✅ User management
✅ Department management
✅ System settings
✅ All features

### Manager
✅ Department management
✅ Manage team work orders
✅ Assign work to staff
✅ View team performance
❌ Cannot manage other departments
❌ Cannot manage users

### Staff
✅ View own assignments
✅ Update own work
✅ Add progress notes
✅ View dashboard
❌ Cannot create work orders
❌ Cannot assign work
❌ Cannot manage departments

### Viewer
✅ View all dashboards
✅ View all work orders (read-only)
✅ View reports
❌ Cannot create/edit/delete
❌ Cannot update status

---

## Data & Demo Information

### Demo Departments
- **Maintenance** (Code: MAINT)
- **Utilities** (Code: UTIL)
- **Cleaning Services** (Code: CLEAN)

### Demo Issues (Pre-created)
- Leaky faucet in Building A
- Electrical outage in west wing
- HVAC malfunction

### Demo Work Orders (Pre-created)
- WO-1: Faucet repair (In Progress)
- WO-2: Electrical outage (In Progress)

---

## Next Steps

1. **Explore Admin Features**
   - Create a new user
   - Create a new department
   - Modify system settings

2. **Create Work Orders**
   - Create a new work order
   - Assign to personnel
   - Update status and add notes

3. **Check Different Roles**
   - Logout and login as Manager
   - Logout and login as Staff
   - See role-based interface

4. **Review Documentation**
   - Read [FEATURES.md](./FEATURES.md) for detailed features
   - Read [PROJECT_DOCUMENTATION.md](./PROJECT_DOCUMENTATION.md) for technical details

---

## Support Resources

- **README.md** - Project overview
- **FEATURES.md** - Complete feature documentation
- **PROJECT_DOCUMENTATION.md** - Technical specifications
- **GETTING_STARTED.md** - This file (Quick start guide)

---

## Troubleshooting

### Port 5173 Already in Use
```bash
npm run dev -- --port 3000
# Try port 3000 instead
```

### Module Not Found Error
```bash
rm -rf node_modules package-lock.json
npm install
```

### Changes Not Showing
```bash
# Hard refresh browser
Ctrl+Shift+R (Windows/Linux)
Cmd+Shift+R (macOS)
```

### Sidebar Not Showing (Mobile)
- Click the menu icon (☰) in the top right
- Sidebar will slide in from left

---

## Production Deployment

This demo is ready for backend integration. To prepare for production:

1. Replace mock data with API calls
2. Implement authentication
3. Add database persistence
4. Set up environment variables
5. Configure API endpoints
6. Add security headers
7. Enable HTTPS
8. Set up logging

See API integration guide (coming soon).

---

**Questions?** Check the documentation files or review the source code in the `src/` directory.

**Happy managing work orders!** 🚀
