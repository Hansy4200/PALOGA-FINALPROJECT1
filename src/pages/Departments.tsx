import React from 'react';
import { useAppStore } from '../store/appStore';
import { PageHeader, Card, Button, Badge } from '../components/Layout';
import { Edit2, Trash2, Plus, Users } from 'lucide-react';
import type { Department } from '../types/index';

export const Departments: React.FC = () => {
  const { departments, users, deleteDepartment, updateDepartment } = useAppStore();
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [editingDept, setEditingDept] = React.useState<Department | null>(null);

  const handleDelete = (deptId: string) => {
    if (confirm('Are you sure you want to delete this department?')) {
      deleteDepartment(deptId);
    }
  };

  const handleSave = (dept: Department) => {
    updateDepartment(dept);
    setIsModalOpen(false);
    setEditingDept(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <PageHeader title="Department Management" description="Manage all departments and assign work orders" />
        <Button
          onClick={() => {
            setEditingDept(null);
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2"
        >
          <Plus size={18} />
          New Department
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {departments.map((dept) => {
          const managers = users.filter((u) => dept.managerIds.includes(u.id));

          return (
            <Card key={dept.id}>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold">{dept.name}</h3>
                  <p className="text-sm text-gray-600">{dept.code}</p>
                </div>
                <Badge text={dept.active ? 'Active' : 'Inactive'} variant={dept.active ? 'success' : 'warning'} />
              </div>

              <p className="text-sm text-gray-700 mb-4">{dept.description}</p>

              <div className="mb-4">
                <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                  <Users size={16} />
                  Managers ({managers.length})
                </h4>
                {managers.length === 0 ? (
                  <p className="text-xs text-gray-500">No managers assigned</p>
                ) : (
                  <ul className="text-xs text-gray-700 space-y-1">
                    {managers.map((m) => (
                      <li key={m.id}>{m.name}</li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  onClick={() => {
                    setEditingDept(dept);
                    setIsModalOpen(true);
                  }}
                  className="flex-1 flex items-center justify-center gap-2"
                >
                  <Edit2 size={16} />
                  Edit
                </Button>
                <Button
                  variant="danger"
                  onClick={() => handleDelete(dept.id)}
                  className="flex-1 flex items-center justify-center gap-2"
                >
                  <Trash2 size={16} />
                  Delete
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {isModalOpen && (
        <DepartmentModal
          department={editingDept}
          onClose={() => {
            setIsModalOpen(false);
            setEditingDept(null);
          }}
          onSave={handleSave}
        />
      )}
    </div>
  );
};

interface DepartmentModalProps {
  department: Department | null;
  onClose: () => void;
  onSave: (dept: Department) => void;
}

const DepartmentModal: React.FC<DepartmentModalProps> = ({ department, onClose, onSave }) => {
  const { users, addDepartment } = useAppStore();
  const [formData, setFormData] = React.useState<Partial<Department>>(
    department || {
      name: '',
      code: '',
      description: '',
      managerIds: [],
      active: true,
    }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newDept: Department = {
      id: department?.id || `dept-${Date.now()}`,
      name: formData.name || '',
      code: formData.code || '',
      description: formData.description || '',
      managerIds: formData.managerIds || [],
      active: formData.active || true,
      createdAt: department?.createdAt || new Date(),
    };

    if (department) {
      onSave(newDept);
    } else {
      addDepartment(newDept);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg p-6 max-w-md w-full">
        <h2 className="text-2xl font-bold mb-4">{department ? 'Edit Department' : 'New Department'}</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Department Name</label>
            <input
              type="text"
              value={formData.name || ''}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Department Code</label>
            <input
              type="text"
              value={formData.code || ''}
              onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea
              value={formData.description || ''}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full border rounded px-3 py-2"
              rows={3}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Assign Managers</label>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {users
                .filter((u) => u.role === 'manager' || u.role === 'admin')
                .map((u) => (
                  <label key={u.id} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={formData.managerIds?.includes(u.id) || false}
                      onChange={(e) => {
                        const managers = formData.managerIds || [];
                        if (e.target.checked) {
                          setFormData({ ...formData, managerIds: [...managers, u.id] });
                        } else {
                          setFormData({
                            ...formData,
                            managerIds: managers.filter((id) => id !== u.id),
                          });
                        }
                      }}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">{u.name}</span>
                  </label>
                ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="active"
              checked={formData.active || false}
              onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
              className="w-4 h-4"
            />
            <label htmlFor="active" className="text-sm">
              Active
            </label>
          </div>

          <div className="flex gap-2 pt-4">
            <Button onClick={onClose} variant="secondary" className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              {department ? 'Update' : 'Create'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
