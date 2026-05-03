import React from 'react';
import { useAppStore } from '../store/appStore';
import { PageHeader, Card, Button, Badge } from '../components/Layout';
import { CheckCircle, Clock } from 'lucide-react';

export const Assignments: React.FC = () => {
  const { workOrders, currentUser } = useAppStore();

  // Get work orders assigned to current user or their department
  const relevantWOs =
    currentUser?.role === 'staff'
      ? workOrders.filter((wo) => wo.assignedTo === currentUser.id)
      : currentUser?.role === 'manager'
        ? workOrders.filter((wo) => wo.departmentId === currentUser.departmentId)
        : workOrders;

  const activeAssignments = relevantWOs.filter(
    (wo) => wo.status === 'assigned' || wo.status === 'in-progress'
  );
  const completedAssignments = relevantWOs.filter((wo) => wo.status === 'completed');

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <PageHeader
          title="Work Assignments"
          description="View and manage your assigned work orders"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <StatCard
          icon={<Clock className="text-yellow-600" size={24} />}
          label="Active Assignments"
          value={activeAssignments.length}
        />
        <StatCard
          icon={<CheckCircle className="text-green-600" size={24} />}
          label="Completed"
          value={completedAssignments.length}
        />
        <StatCard
          icon={<Clock className="text-blue-600" size={24} />}
          label="Total"
          value={relevantWOs.length}
        />
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-bold">Active Assignments</h3>
        {activeAssignments.length === 0 ? (
          <Card>
            <p className="text-center text-gray-500 py-8">No active assignments</p>
          </Card>
        ) : (
          activeAssignments.map((wo) => (
            <AssignmentCard key={wo.id} workOrder={wo} />
          ))
        )}
      </div>

      <div className="space-y-4 mt-8">
        <h3 className="text-xl font-bold">Completed Assignments</h3>
        {completedAssignments.length === 0 ? (
          <Card>
            <p className="text-center text-gray-500 py-8">No completed assignments yet</p>
          </Card>
        ) : (
          completedAssignments.map((wo) => (
            <AssignmentCard key={wo.id} workOrder={wo} />
          ))
        )}
      </div>
    </div>
  );
};

interface AssignmentCardProps {
  workOrder: any;
}

const AssignmentCard: React.FC<AssignmentCardProps> = ({ workOrder }) => {
  const { issues, departments, updateWorkOrder } = useAppStore();
  const [newNote, setNewNote] = React.useState('');
  const issue = issues.find((i) => i.id === workOrder.issueId);
  const dept = departments.find((d) => d.id === workOrder.departmentId);

  const handleAddNote = () => {
    if (newNote.trim()) {
      const updatedWO = {
        ...workOrder,
        progressNotes: [
          ...workOrder.progressNotes,
          {
            id: `note-${Date.now()}`,
            workOrderId: workOrder.id,
            note: newNote,
            createdBy: 'current-user',
            createdAt: new Date(),
          },
        ],
      };
      updateWorkOrder(updatedWO);
      setNewNote('');
    }
  };

  const handleStatusChange = (newStatus: string) => {
    updateWorkOrder({
      ...workOrder,
      status: newStatus,
      actualCompletionDate: newStatus === 'completed' ? new Date() : undefined,
    });
  };

  return (
    <Card>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-lg font-bold">{issue?.title}</h4>
            <p className="text-sm text-gray-600">WO #{workOrder.id}</p>
          </div>
          <Badge
            text={workOrder.status.toUpperCase()}
            variant={
              workOrder.status === 'completed'
                ? 'success'
                : workOrder.status === 'in-progress'
                  ? 'info'
                  : 'warning'
            }
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <p className="text-gray-600">Department</p>
            <p className="font-medium">{dept?.name}</p>
          </div>
          <div>
            <p className="text-gray-600">Priority</p>
            <Badge
              text={workOrder.priority.toUpperCase()}
              variant={
                workOrder.priority === 'critical'
                  ? 'danger'
                  : workOrder.priority === 'high'
                    ? 'warning'
                    : 'info'
              }
            />
          </div>
          <div>
            <p className="text-gray-600">Est. Completion</p>
            <p className="font-medium">{workOrder.estimatedCompletionDate.toLocaleDateString()}</p>
          </div>
          <div>
            <p className="text-gray-600">Days Remaining</p>
            <p className="font-medium">
              {Math.ceil(
                (workOrder.estimatedCompletionDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24)
              )}{' '}
              days
            </p>
          </div>
        </div>

        {issue?.description && (
          <div>
            <p className="text-sm text-gray-600 mb-1">Description</p>
            <p className="text-sm bg-gray-50 p-3 rounded">{issue.description}</p>
          </div>
        )}

        <div>
          <p className="text-sm font-medium mb-2">Progress Notes</p>
          <div className="bg-gray-50 p-3 rounded space-y-2 max-h-40 overflow-y-auto mb-3">
            {workOrder.progressNotes.length === 0 ? (
              <p className="text-xs text-gray-500">No progress notes yet</p>
            ) : (
              workOrder.progressNotes.map((note: any) => (
                <div key={note.id} className="text-xs border-b pb-2 last:border-b-0">
                  <p className="font-medium">{note.note}</p>
                  <p className="text-gray-500">{note.createdAt.toLocaleString()}</p>
                </div>
              ))
            )}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="Add a progress note..."
              className="flex-1 border rounded px-3 py-2 text-sm"
              onKeyDown={(e) => e.key === 'Enter' && handleAddNote()}
            />
            <Button onClick={handleAddNote} className="text-sm">
              Add Note
            </Button>
          </div>
        </div>

        {workOrder.status !== 'completed' && (
          <div className="flex gap-2 pt-4">
            <select
              value={workOrder.status}
              onChange={(e) => handleStatusChange(e.target.value)}
              className="flex-1 border rounded px-3 py-2 text-sm"
            >
              <option value="assigned">Assigned</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        )}
      </div>
    </Card>
  );
};

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: number;
}

const StatCard: React.FC<StatCardProps> = ({ icon, label, value }) => (
  <Card>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-gray-600 text-sm">{label}</p>
        <p className="text-3xl font-bold mt-1">{value}</p>
      </div>
      <div className="opacity-50">{icon}</div>
    </div>
  </Card>
);
