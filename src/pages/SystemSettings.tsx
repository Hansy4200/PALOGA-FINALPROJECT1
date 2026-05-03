import React from 'react';
import { PageHeader, Card, Button } from '../components/Layout';
import { Settings, Database, Lock, Bell } from 'lucide-react';

export const SystemSettings: React.FC = () => {
  const [settings, setSettings] = React.useState({
    appName: 'WorkOrder Pro',
    maintenanceMode: false,
    autoBackup: true,
    backupFrequency: 'daily',
    emailNotifications: true,
    twoFactorAuth: false,
    sessionTimeout: 30,
    theme: 'light',
  });

  const handleSave = () => {
    alert('Settings saved successfully!');
  };

  return (
    <div>
      <PageHeader
        title="System Settings"
        description="Configure system-wide settings and preferences"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <Settings className="text-blue-600" size={24} />
            <h3 className="text-xl font-bold">General Settings</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Application Name</label>
              <input
                type="text"
                value={settings.appName}
                onChange={(e) => setSettings({ ...settings, appName: e.target.value })}
                className="w-full border rounded px-3 py-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Theme</label>
              <select
                value={settings.theme}
                onChange={(e) => setSettings({ ...settings, theme: e.target.value })}
                className="w-full border rounded px-3 py-2"
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="auto">Auto</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Session Timeout (minutes)</label>
              <input
                type="number"
                value={settings.sessionTimeout}
                onChange={(e) =>
                  setSettings({ ...settings, sessionTimeout: parseInt(e.target.value) })
                }
                className="w-full border rounded px-3 py-2"
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="maintenance"
                checked={settings.maintenanceMode}
                onChange={(e) =>
                  setSettings({ ...settings, maintenanceMode: e.target.checked })
                }
                className="w-4 h-4"
              />
              <label htmlFor="maintenance" className="text-sm">
                Maintenance Mode
              </label>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-4">
            <Database className="text-green-600" size={24} />
            <h3 className="text-xl font-bold">Backup Settings</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="autoBackup"
                checked={settings.autoBackup}
                onChange={(e) => setSettings({ ...settings, autoBackup: e.target.checked })}
                className="w-4 h-4"
              />
              <label htmlFor="autoBackup" className="text-sm">
                Enable Automatic Backups
              </label>
            </div>

            {settings.autoBackup && (
              <div>
                <label className="block text-sm font-medium mb-1">Backup Frequency</label>
                <select
                  value={settings.backupFrequency}
                  onChange={(e) =>
                    setSettings({ ...settings, backupFrequency: e.target.value })
                  }
                  className="w-full border rounded px-3 py-2"
                >
                  <option value="hourly">Hourly</option>
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
            )}

            <Button className="w-full">Create Manual Backup</Button>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-4">
            <Lock className="text-red-600" size={24} />
            <h3 className="text-xl font-bold">Security Settings</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="twoFactor"
                checked={settings.twoFactorAuth}
                onChange={(e) =>
                  setSettings({ ...settings, twoFactorAuth: e.target.checked })
                }
                className="w-4 h-4"
              />
              <label htmlFor="twoFactor" className="text-sm">
                Require Two-Factor Authentication
              </label>
            </div>

            <Button className="w-full" variant="secondary">
              Force Password Reset for All Users
            </Button>

            <Button className="w-full" variant="secondary">
              View Audit Log
            </Button>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-4">
            <Bell className="text-yellow-600" size={24} />
            <h3 className="text-xl font-bold">Notifications</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="emailNotif"
                checked={settings.emailNotifications}
                onChange={(e) =>
                  setSettings({ ...settings, emailNotifications: e.target.checked })
                }
                className="w-4 h-4"
              />
              <label htmlFor="emailNotif" className="text-sm">
                Enable Email Notifications
              </label>
            </div>

            <Button className="w-full" variant="secondary">
              Test Email Notification
            </Button>
          </div>
        </Card>
      </div>

      <div className="mt-8 flex gap-4 justify-end">
        <Button variant="secondary">Cancel</Button>
        <Button onClick={handleSave}>Save All Settings</Button>
      </div>

      <Card className="mt-8 bg-blue-50">
        <h3 className="font-bold mb-2">System Information</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Version:</span>
            <span>1.0.0</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Last Updated:</span>
            <span>{new Date().toLocaleDateString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Environment:</span>
            <span>Production</span>
          </div>
        </div>
      </Card>
    </div>
  );
};
