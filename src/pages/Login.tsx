import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/appStore';
import { Button } from '../components/Layout';
import { Building2, LogIn } from 'lucide-react';
import { mockUsers } from '../utils/mockData';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const { setCurrentUser } = useAppStore();
  const [selectedUserId, setSelectedUserId] = React.useState(mockUsers[0].id);

  const handleLogin = () => {
    const user = mockUsers.find((u) => u.id === selectedUserId);
    if (user) {
      setCurrentUser(user);
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-900 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full">
        <div className="flex items-center justify-center gap-3 mb-8">
          <Building2 size={32} className="text-blue-600" />
          <h1 className="text-3xl font-bold text-gray-900">WorkOrder Pro</h1>
        </div>

        <h2 className="text-2xl font-bold text-center mb-2 text-gray-900">Welcome Back</h2>
        <p className="text-center text-gray-600 mb-8">Demo: Select a user to continue</p>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Select User</label>
            <select
              value={selectedUserId}
              onChange={(e) => setSelectedUserId(e.target.value)}
              className="w-full border-2 rounded-lg px-4 py-3 focus:border-blue-600 focus:outline-none"
            >
              {mockUsers.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name} ({user.role})
                </option>
              ))}
            </select>
          </div>

          <Button
            onClick={handleLogin}
            className="w-full py-3 flex items-center justify-center gap-2 text-lg"
          >
            <LogIn size={20} />
            Login
          </Button>
        </div>

        <div className="mt-8 pt-8 border-t">
          <p className="text-xs text-gray-600 text-center mb-3">Demo Users Available:</p>
          <div className="space-y-2 text-xs">
            {mockUsers.map((user) => (
              <div key={user.id} className="flex justify-between text-gray-700">
                <span className="font-medium">{user.name}</span>
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                  {user.role}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
