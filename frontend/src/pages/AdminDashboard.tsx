import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { ShieldCheck, User, Settings, Folder } from "lucide-react";

// -----------------------------------------------------
// ADMIN MODAL WITH CLICK FIX
// -----------------------------------------------------
function AdminModal({
  title,
  children,
  onClose,
}: {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50" onClick={onClose}>
      <div className="bg-white rounded-lg p-6 shadow-xl w-full max-w-md" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-xl font-semibold mb-4">{title}</h2>

        {children}

        <button
          onClick={onClose}
          className="mt-6 px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400 transition"
        >
          Close
        </button>
      </div>
    </div>
  );
}

// -----------------------------------------------------
// MAIN ADMIN DASHBOARD PAGE
// -----------------------------------------------------
export default function AdminDashboard() {
  const navigate = useNavigate();

  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);

  // modal states
  const [showResetModal, setShowResetModal] = useState(false);
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [showDeactivateModal, setShowDeactivateModal] = useState(false);

  const [showUpdateProjectModal, setShowUpdateProjectModal] = useState(false);
  const [showDeleteProjectModal, setShowDeleteProjectModal] = useState(false);
  const [showToggleLockModal, setShowToggleLockModal] = useState(false);

  const [showSystemHealthModal, setShowSystemHealthModal] = useState(false);
  const [showAuditLogsModal, setShowAuditLogsModal] = useState(false);
  const [showWebhookMonitorModal, setShowWebhookMonitorModal] = useState(false);

  useEffect(() => {
    const role = localStorage.getItem("role");
    setIsAdmin(role === "admin");
  }, []);

  if (isAdmin === null) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Checking permissions…
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center text-center p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Access Denied</h1>
        <p className="text-gray-600 mb-4">
          You must be an administrator to view this page.
        </p>
        <button
          onClick={() => navigate("/dashboard")}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">

        <header className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Control Panel</h1>
          <ShieldCheck className="h-8 w-8 text-yellow-600" />
        </header>

        {/* GRID LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* ---------------- USERS PANEL ---------------- */}
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <User className="text-gray-700" />
              <h2 className="text-xl font-semibold text-gray-900">Manage Users</h2>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Reset User Password</span>
                <button
                  onClick={() => setShowResetModal(true)}
                  className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
                >
                  Reset
                </button>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Change User Role</span>
                <button
                  onClick={() => setShowRoleModal(true)}
                  className="px-3 py-1 bg-gray-800 text-white rounded hover:bg-gray-900 text-sm"
                >
                  Edit
                </button>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Deactivate User</span>
                <button
                  onClick={() => setShowDeactivateModal(true)}
                  className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
                >
                  Deactivate
                </button>
              </div>
            </div>
          </div>

          {/* ---------------- PROJECTS PANEL ---------------- */}
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <Folder className="text-gray-700" />
              <h2 className="text-xl font-semibold text-gray-900">Manage Projects</h2>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Update Project</span>
                <button
                  onClick={() => setShowUpdateProjectModal(true)}
                  className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
                >
                  Edit
                </button>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Delete Project</span>
                <button
                  onClick={() => setShowDeleteProjectModal(true)}
                  className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
                >
                  Delete
                </button>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Lock / Unlock Project</span>
                <button
                  onClick={() => setShowToggleLockModal(true)}
                  className="px-3 py-1 bg-yellow-600 text-white rounded hover:bg-yellow-700 text-sm"
                >
                  Toggle
                </button>
              </div>
            </div>
          </div>

          {/* ---------------- SYSTEM TOOLS PANEL ---------------- */}
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <Settings className="text-gray-700" />
              <h2 className="text-xl font-semibold text-gray-900">System Tools</h2>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">View System Health</span>
                <button
                  onClick={() => setShowSystemHealthModal(true)}
                  className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
                >
                  Open
                </button>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Audit Logs</span>
                <button
                  onClick={() => setShowAuditLogsModal(true)}
                  className="px-3 py-1 bg-gray-800 text-white rounded hover:bg-gray-900 text-sm"
                >
                  View
                </button>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Webhook Monitor</span>
                <button
                  onClick={() => setShowWebhookMonitorModal(true)}
                  className="px-3 py-1 bg-yellow-600 text-white rounded hover:bg-yellow-700 text-sm"
                >
                  Inspect
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ---------------- MODALS ---------------- */}

        {showResetModal && (
          <AdminModal title="Reset User Password" onClose={() => setShowResetModal(false)}>
            <p className="text-gray-700">Password reset functionality coming soon.</p>
          </AdminModal>
        )}

        {showRoleModal && (
          <AdminModal title="Change User Role" onClose={() => setShowRoleModal(false)}>
            <p className="text-gray-700">Role editing UI coming soon.</p>
          </AdminModal>
        )}

        {showDeactivateModal && (
          <AdminModal title="Deactivate User" onClose={() => setShowDeactivateModal(false)}>
            <p className="text-gray-700">Deactivation confirmation goes here.</p>
          </AdminModal>
        )}

        {showUpdateProjectModal && (
          <AdminModal title="Update Project" onClose={() => setShowUpdateProjectModal(false)}>
            <p className="text-gray-700">Project update UI will go here.</p>
          </AdminModal>
        )}

        {showDeleteProjectModal && (
          <AdminModal title="Delete Project" onClose={() => setShowDeleteProjectModal(false)}>
            <p className="text-gray-700">Project delete confirmation goes here.</p>
          </AdminModal>
        )}

        {showToggleLockModal && (
          <AdminModal title="Lock or Unlock Project" onClose={() => setShowToggleLockModal(false)}>
            <p className="text-gray-700">Lock/unlock options go here.</p>
          </AdminModal>
        )}

        {showSystemHealthModal && (
          <AdminModal title="System Health" onClose={() => setShowSystemHealthModal(false)}>
            <p className="text-gray-700">System monitoring UI coming soon.</p>
          </AdminModal>
        )}

        {showAuditLogsModal && (
          <AdminModal title="Audit Logs" onClose={() => setShowAuditLogsModal(false)}>
            <p className="text-gray-700">Audit log viewing UI coming soon.</p>
          </AdminModal>
        )}

        {showWebhookMonitorModal && (
          <AdminModal title="Webhook Monitor" onClose={() => setShowWebhookMonitorModal(false)}>
            <p className="text-gray-700">Webhook details coming soon.</p>
          </AdminModal>
        )}
      </div>
    </div>
  );
}
