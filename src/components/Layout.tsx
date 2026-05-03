import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, LogOut, Home, Building2, Clipboard, Settings } from 'lucide-react';
import { useAppStore } from '../store/appStore';

export const Header: React.FC = () => {
  const { currentUser, logout } = useAppStore();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Building2 size={28} />
          <h1 className="text-2xl font-bold">City Issue Reporting</h1>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <span className="text-sm">{currentUser?.name} ({currentUser?.role})</span>
          <button
            onClick={() => {
              logout();
              navigate('/login');
            }}
            className="flex items-center gap-2 hover:bg-blue-700 px-3 py-2 rounded transition"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>

        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <Menu size={24} />
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="bg-blue-700 px-4 py-3 md:hidden">
          <div className="flex flex-col gap-3">
            <span className="text-sm">{currentUser?.name}</span>
            <button
              onClick={() => {
                logout();
                navigate('/login');
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 hover:bg-blue-600 px-3 py-2 rounded transition"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export const Sidebar: React.FC = () => {
  const { currentUser } = useAppStore();
  const navigate = useNavigate();

  const isAdmin = currentUser?.role === 'admin';
  const isManager = currentUser?.role === 'manager' || currentUser?.role === 'admin';

  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen hidden md:block">
      <nav className="p-6 space-y-2">
        <NavLink icon={<Home size={20} />} label="Dashboard" onClick={() => navigate('/')} />
        <NavLink
          icon={<Building2 size={20} />}
          label="Departments"
          onClick={() => navigate('/departments')}
        />
        <NavLink
          icon={<Clipboard size={20} />}
          label="Work Orders"
          onClick={() => navigate('/work-orders')}
        />

        {isManager && (
          <NavLink
            icon={<Clipboard size={20} />}
            label="Assignments"
            onClick={() => navigate('/assignments')}
          />
        )}

        {isAdmin && (
          <>
            <hr className="my-4 border-gray-700" />
            <NavLink
              icon={<Settings size={20} />}
              label="User Management"
              onClick={() => navigate('/admin/users')}
            />
            <NavLink
              icon={<Settings size={20} />}
              label="System Settings"
              onClick={() => navigate('/admin/settings')}
            />
          </>
        )}
      </nav>
    </aside>
  );
};

interface NavLinkProps {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  active?: boolean;
}

const NavLink: React.FC<NavLinkProps> = ({ icon, label, onClick, active }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded transition ${
      active ? 'bg-blue-600' : 'hover:bg-gray-800'
    }`}
  >
    {icon}
    <span>{label}</span>
  </button>
);

interface PageHeaderProps {
  title: string;
  description?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, description }) => (
  <div className="mb-6">
    <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
    {description && <p className="text-gray-600 mt-2">{description}</p>}
  </div>
);

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className = '' }) => (
  <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>{children}</div>
);

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, ...props }) => {
  const baseClass = 'px-4 py-2 rounded font-medium transition';
  const variantClass = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'bg-gray-600 text-white hover:bg-gray-700',
    danger: 'bg-red-600 text-white hover:bg-red-700',
  }[variant];

  return (
    <button className={`${baseClass} ${variantClass}`} {...props}>
      {children}
    </button>
  );
};

interface BadgeProps {
  text: string;
  variant?: 'success' | 'warning' | 'danger' | 'info';
}

export const Badge: React.FC<BadgeProps> = ({ text, variant = 'info' }) => {
  const variantClass = {
    success: 'bg-green-100 text-green-800',
    warning: 'bg-yellow-100 text-yellow-800',
    danger: 'bg-red-100 text-red-800',
    info: 'bg-blue-100 text-blue-800',
  }[variant];

  return <span className={`${variantClass} px-3 py-1 rounded-full text-sm font-medium`}>{text}</span>;
};

export const LoadingSpinner: React.FC = () => (
  <div className="flex justify-center items-center p-8">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
  </div>
);
