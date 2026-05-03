import React from 'react';
import { useAppStore } from '../store/appStore';
import { PageHeader, Card, Badge } from '../components/Layout';
import { BarChart3, AlertCircle, CheckCircle, Clock } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { workOrders, issues, departments, users, currentUser } = useAppStore();

  const activeWorkOrders = workOrders.filter(
    (wo) => wo.status === 'assigned' || wo.status === 'in-progress'
  ).length;
  const completedWorkOrders = workOrders.filter((wo) => wo.status === 'completed').length;
  const criticalIssues = issues.filter((i) => i.priority === 'critical').length;
  const openIssues = issues.filter((i) => i.status === 'open').length;

  const recentWorkOrders = workOrders.slice(-5).reverse();

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description={`Welcome back, ${currentUser?.name}!`}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          icon={<Clock className="text-blue-600" />}
          label="Active Work Orders"
          value={activeWorkOrders}
        />
        <StatCard
          icon={<CheckCircle className="text-green-600" />}
          label="Completed"
          value={completedWorkOrders}
        />
        <StatCard
          icon={<AlertCircle className="text-red-600" />}
          label="Critical Issues"
          value={criticalIssues}
        />
        <StatCard
          icon={<BarChart3 className="text-purple-600" />}
          label="Total Departments"
          value={departments.length}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <h3 className="text-xl font-bold mb-4">Recent Work Orders</h3>
            <div className="space-y-3">
              {recentWorkOrders.length === 0 ? (
                <p className="text-gray-500">No work orders yet</p>
              ) : (
                recentWorkOrders.map((wo) => {
                  const issue = issues.find((i) => i.id === wo.issueId);
                  const assignee = users.find((u) => u.id === wo.assignedTo);

                  return (
                    <div
                      key={wo.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded"
                    >
                      <div>
                        <p className="font-medium">{issue?.title}</p>
                        <p className="text-sm text-gray-600">
                          Assigned to: {assignee?.name || 'Unassigned'}
                        </p>
                      </div>
                      <Badge
                        text={wo.status.toUpperCase()}
                        variant={
                          wo.status === 'completed'
                            ? 'success'
                            : wo.status === 'in-progress'
                              ? 'info'
                              : 'warning'
                        }
                      />
                    </div>
                  );
                })
              )}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <h3 className="text-lg font-bold mb-4">System Stats</h3>
            <div className="space-y-3">
              <StatRow label="Total Users" value={users.length} />
              <StatRow label="Total Departments" value={departments.length} />
              <StatRow label="Total Issues" value={issues.length} />
              <StatRow label="Total Work Orders" value={workOrders.length} />
              <StatRow label="Open Issues" value={openIssues} className="text-orange-600" />
            </div>
          </Card>

          <Card>
            <h3 className="text-lg font-bold mb-4">Your Role</h3>
            <div className="text-sm text-gray-600">
              <Badge text={currentUser?.role?.toUpperCase() || 'UNKNOWN'} />
            </div>
          </Card>
        </div>
      </div>
    </div>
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
      <div className="text-4xl opacity-50">{icon}</div>
    </div>
  </Card>
);

interface StatRowProps {
  label: string;
  value: number;
  className?: string;
}

const StatRow: React.FC<StatRowProps> = ({ label, value, className = '' }) => (
  <div className="flex justify-between">
    <span className="text-gray-600">{label}:</span>
    <span className={`font-bold ${className}`}>{value}</span>
  </div>
);
