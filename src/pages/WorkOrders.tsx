import React from 'react';
import { useAppStore } from '../store/appStore';
import { PageHeader, Card, Button, Badge } from '../components/Layout';
import { Plus, Edit2, Trash2, ChevronDown } from 'lucide-react';
import type { WorkOrder, Issue } from '../types/index';

export const WorkOrders: React.FC = () => {
  const { workOrders, issues, departments, users, updateWorkOrder, deleteWorkOrder } = useAppStore();
  const [expandedId, setExpandedId] = React.useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [editingWO, setEditingWO] = React.useState<WorkOrder | null>(null);

  const handleDelete = (woId: string) => {
    if (confirm('Are you sure you want to delete this work order?')) {
      deleteWorkOrder(woId);
    }
  };

  const statusVariant = (status: string) => {
    switch (status) {
      case 'completed':
        return 'success';
      case 'in-progress':
        return 'info';
      case 'cancelled':
        return 'danger';
      default:
        return 'warning';
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <PageHeader
          title="Work Orders"
          description="Track and manage all assigned work orders"
        />
        <Button
          onClick={() => {
            setEditingWO(null);
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2"
        >
          <Plus size={18} />
          New Work Order
        </Button>
      </div>

      <div className="space-y-4">
        {workOrders.length === 0 ? (
          <Card>
            <p className="text-center text-gray-500 py-8">No work orders yet. Create one to get started.</p>
          </Card>
        ) : (
          workOrders.map((wo) => {
            const issue = issues.find((i) => i.id === wo.issueId);
            const dept = departments.find((d) => d.id === wo.departmentId);
            const assignee = users.find((u) => u.id === wo.assignedTo);
            const isExpanded = expandedId === wo.id;

            return (
              <Card key={wo.id} className="cursor-pointer hover:shadow-lg transition">
                <div
                  onClick={() => setExpandedId(isExpanded ? null : wo.id)}
                  className="flex items-center justify-between"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <ChevronDown
                        size={20}
                        className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                      />
                      <div>
                        <h3 className="font-bold text-lg">{issue?.title}</h3>
                        <p className="text-sm text-gray-600">
                          WO #{wo.id} • {dept?.name}
                        </p>
                      </div>
                    </div>
                  </div>
                  <Badge text={wo.status.toUpperCase()} variant={statusVariant(wo.status)} />
                </div>

                {isExpanded && (
                  <div className="mt-4 pt-4 border-t space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-600">Assigned To</p>
                        <p className="font-medium">{assignee?.name || 'Unassigned'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Priority</p>
                        <Badge
                          text={wo.priority.toUpperCase()}
                          variant={
                            wo.priority === 'critical'
                              ? 'danger'
                              : wo.priority === 'high'
                                ? 'warning'
                                : 'info'
                          }
                        />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Est. Completion</p>
                        <p className="font-medium">{wo.estimatedCompletionDate.toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Created</p>
                        <p className="font-medium">{wo.createdAt.toLocaleDateString()}</p>
                      </div>
                    </div>

                    {issue && (
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Issue Description</p>
                        <p className="text-sm bg-gray-50 p-3 rounded">{issue.description}</p>
                      </div>
                    )}

                    {wo.progressNotes.length > 0 && (
                      <div>
                        <p className="text-sm text-gray-600 mb-2 font-medium">Progress Notes</p>
                        <div className="space-y-2 bg-gray-50 p-3 rounded">
                          {wo.progressNotes.map((note) => (
                            <div key={note.id} className="text-sm border-b last:border-b-0 pb-2">
                              <p className="font-medium">{note.note}</p>
                              <p className="text-xs text-gray-500">
                                {note.createdAt.toLocaleString()}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex gap-2 pt-4">
                      <Button
                        variant="secondary"
                        onClick={() => {
                          setEditingWO(wo);
                          setIsModalOpen(true);
                        }}
                        className="flex items-center justify-center gap-2 flex-1"
                      >
                        <Edit2 size={16} />
                        Edit
                      </Button>
                      <Button
                        variant="danger"
                        onClick={() => handleDelete(wo.id)}
                        className="flex items-center justify-center gap-2 flex-1"
                      >
                        <Trash2 size={16} />
                        Delete
                      </Button>
                    </div>
                  </div>
                )}
              </Card>
            );
          })
        )}
      </div>

      {isModalOpen && (
        <WorkOrderModal
          workOrder={editingWO}
          onClose={() => {
            setIsModalOpen(false);
            setEditingWO(null);
          }}
          onSave={(wo) => {
            updateWorkOrder(wo);
            setIsModalOpen(false);
            setEditingWO(null);
          }}
        />
      )}
    </div>
  );
};

interface WorkOrderModalProps {
  workOrder: WorkOrder | null;
  onClose: () => void;
  onSave: (wo: WorkOrder) => void;
}

const WorkOrderModal: React.FC<WorkOrderModalProps> = ({ workOrder, onClose, onSave }) => {
  const { issues, departments, users, addWorkOrder, addIssue, currentUser } = useAppStore();
  const [formData, setFormData] = React.useState<Partial<WorkOrder>>(
    workOrder || {
      issueId: '',
      departmentId: '',
      assignedTo: '',
      status: 'pending',
      priority: 'medium',
      estimatedCompletionDate: new Date(),
      progressNotes: [],
    }
  );
  const [isOtherIssue, setIsOtherIssue] = React.useState(false);
  const [customIssueDescription, setCustomIssueDescription] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let issueId = formData.issueId || '';

    // If "Other issue" is selected, create a new issue
    if (isOtherIssue && customIssueDescription) {
      const newIssue: Issue = {
        id: `issue-${Date.now()}`,
        title: customIssueDescription,
        description: customIssueDescription,
        priority: (formData.priority as any) || 'medium',
        status: 'open',
        reportedBy: currentUser?.id || 'user-1',
        reportedDate: new Date(),
        location: '',
      };
      addIssue(newIssue);
      issueId = newIssue.id;
    }

    const newWO: WorkOrder = {
      id: workOrder?.id || `wo-${Date.now()}`,
      issueId: issueId,
      departmentId: formData.departmentId || '',
      assignedTo: formData.assignedTo,
      status: (formData.status as any) || 'pending',
      priority: (formData.priority as any) || 'medium',
      estimatedCompletionDate: formData.estimatedCompletionDate || new Date(),
      progressNotes: workOrder?.progressNotes || [],
      createdAt: workOrder?.createdAt || new Date(),
      updatedAt: new Date(),
    };

    if (workOrder) {
      onSave(newWO);
    } else {
      addWorkOrder(newWO);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg p-6 max-w-md w-full">
        <h2 className="text-2xl font-bold mb-4">{workOrder ? 'Edit Work Order' : 'New Work Order'}</h2>

        <form onSubmit={handleSubmit} className="space-y-4 max-h-96 overflow-y-auto">
          <div>
            <label className="block text-sm font-medium mb-1">Issue</label>
            <select
              value={isOtherIssue ? 'other' : (formData.issueId || '')}
              onChange={(e) => {
                if (e.target.value === 'other') {
                  setIsOtherIssue(true);
                  setFormData({ ...formData, issueId: '' });
                } else {
                  setIsOtherIssue(false);
                  setCustomIssueDescription('');
                  setFormData({ ...formData, issueId: e.target.value });
                }
              }}
              className="w-full border rounded px-3 py-2"
              required
            >
              <option value="">Select an issue</option>
              {issues.map((i) => (
                <option key={i.id} value={i.id}>
                  {i.title}
                </option>
              ))}
              <option value="other">Other issue</option>
            </select>
          </div>

          {isOtherIssue && (
            <div>
              <label className="block text-sm font-medium mb-1">Describe the issue</label>
              <textarea
                value={customIssueDescription}
                onChange={(e) => setCustomIssueDescription(e.target.value)}
                placeholder="Enter your issue details here..."
                className="w-full border rounded px-3 py-2 resize-none"
                rows={3}
                required
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-1">Department</label>
            <select
              value={formData.departmentId || ''}
              onChange={(e) => setFormData({ ...formData, departmentId: e.target.value })}
              className="w-full border rounded px-3 py-2"
              required
            >
              <option value="">Select a department</option>
              {departments.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Assign To</label>
            <select
              value={formData.assignedTo || ''}
              onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
              className="w-full border rounded px-3 py-2"
            >
              <option value="">Unassigned</option>
              {users
                .filter((u) => u.role === 'staff' || u.role === 'manager')
                .map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                  </option>
                ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Status</label>
            <select
              value={formData.status || ''}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
              className="w-full border rounded px-3 py-2"
              required
            >
              <option value="pending">Pending</option>
              <option value="assigned">Assigned</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Priority</label>
            <select
              value={formData.priority || ''}
              onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}
              className="w-full border rounded px-3 py-2"
              required
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Est. Completion Date</label>
            <input
              type="date"
              value={formData.estimatedCompletionDate?.toISOString().split('T')[0] || ''}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  estimatedCompletionDate: new Date(e.target.value),
                })
              }
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>

          <div className="flex gap-2 pt-4">
            <Button onClick={onClose} variant="secondary" className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              {workOrder ? 'Update' : 'Create'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
