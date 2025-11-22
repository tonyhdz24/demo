import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { authApi } from "../services/authApi";
import { ShieldCheck, User, Settings, Folder } from "lucide-react";

// -----------------------------------------------------
// REUSABLE ADMIN MODAL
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
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg p-6 shadow-xl w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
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
// CREATE USER FORM COMPONENT
// -----------------------------------------------------
interface CreateUserFormProps {
  newUserName: string;
  setNewUserName: (value: string) => void;
  newUserEmail: string;
  setNewUserEmail: (value: string) => void;
  newUserPassword: string;
  setNewUserPassword: (value: string) => void;
  newUserRole: string;
  setNewUserRole: (value: string) => void;
  createUserError: string;
  createUserSuccess: string;
  setCreateUserError: (value: string) => void;
  setCreateUserSuccess: (value: string) => void;
  closeModal: () => void;
}


function CreateUserForm({
  newUserName,
  setNewUserName,
  newUserEmail,
  setNewUserEmail,
  newUserPassword,
  setNewUserPassword,
  newUserRole,
  setNewUserRole,
  createUserError,
  createUserSuccess,
  setCreateUserError,
  setCreateUserSuccess,
  closeModal,
}: CreateUserFormProps) {

  const handleCreateUser = async () => {
    setCreateUserError("");
    setCreateUserSuccess("");

    try {
      await authApi.createUser({
        full_name: newUserName,
        email: newUserEmail,
        password: newUserPassword,
        role: newUserRole,
      });

      setCreateUserSuccess("User created successfully!");

      setNewUserName("");
      setNewUserEmail("");
      setNewUserPassword("");
      setNewUserRole("customer");

      setTimeout(() => closeModal(), 800);
    } catch (err: any) {
      setCreateUserError(
        err?.response?.data?.detail || "Failed to create user."
      );
    }
  };

  return (
    <div className="space-y-4">
      {createUserError && (
        <p className="text-red-600 text-sm">{createUserError}</p>
      )}

      {createUserSuccess && (
        <p className="text-green-600 text-sm">{createUserSuccess}</p>
      )}

      <div>
        <label className="block text-sm font-medium mb-1">Full Name</label>
        <input
          type="text"
          className="w-full border rounded px-3 py-2"
          placeholder="John Doe"
          value={newUserName}
          onChange={(e) => setNewUserName(e.target.value)}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Email</label>
        <input
          type="email"
          className="w-full border rounded px-3 py-2"
          placeholder="user@example.com"
          value={newUserEmail}
          onChange={(e) => setNewUserEmail(e.target.value)}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Password</label>
        <input
          type="password"
          className="w-full border rounded px-3 py-2"
          placeholder="••••••••"
          value={newUserPassword}
          onChange={(e) => setNewUserPassword(e.target.value)}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Role</label>
        <select
          className="w-full border rounded px-3 py-2"
          value={newUserRole}
          onChange={(e) => setNewUserRole(e.target.value)}
        >
          <option value="customer">Customer</option>
          <option value="employee">Employee</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      <button
        onClick={handleCreateUser}
        className="w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Create User
      </button>
    </div>
  );
}

// -----------------------------------------------------
// MAIN ADMIN DASHBOARD
// -----------------------------------------------------
export default function AdminDashboard() {
  const navigate = useNavigate();

  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);

  // Modal states
  const [showResetModal, setShowResetModal] = useState(false);
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [showDeactivateModal, setShowDeactivateModal] = useState(false);
  // Deactivate User State
  const [deactivateEmail, setDeactivateEmail] = useState("");
  const [deactivateError, setDeactivateError] = useState("");
  const [deactivateSuccess, setDeactivateSuccess] = useState("");

  const [showCreateUserModal, setShowCreateUserModal] = useState(false);

  const [showUpdateProjectModal, setShowUpdateProjectModal] = useState(false);
  const [showDeleteProjectModal, setShowDeleteProjectModal] = useState(false);
  const [showToggleLockModal, setShowToggleLockModal] = useState(false);

  const [showSystemHealthModal, setShowSystemHealthModal] = useState(false);
  const [showAuditLogsModal, setShowAuditLogsModal] = useState(false);
  const [showWebhookMonitorModal, setShowWebhookMonitorModal] = useState(false);

  // User form state
  const [newUserName, setNewUserName] = useState("");
  const [newUserEmail, setNewUserEmail] = useState("");
  const [newUserPassword, setNewUserPassword] = useState("");
  const [newUserRole, setNewUserRole] = useState("customer");

  const [createUserError, setCreateUserError] = useState("");
  const [createUserSuccess, setCreateUserSuccess] = useState("");

  const [showUserListModal, setShowUserListModal] = useState(false);
  const [systemUsers, setSystemUsers] = useState<any[]>([]);

  // Load user role
  useEffect(() => {
    const raw = localStorage.getItem("auth_user");
    const user = raw ? JSON.parse(raw) : null;
    setIsAdmin(user?.role === "admin");
  }, []);

  // ---------------------------------------------------
  // SYSTEM USERS LIST HOOK  (INSERT THIS BLOCK HERE)
  // ---------------------------------------------------
  useEffect(() => {
    if (!showUserListModal) return;

    const fetchUsers = async () => {
      try {
        const res = await authApi.getAllUsers();
        setSystemUsers(
          res.data.filter(
            (u: any) => u.role === "employee" || u.role === "admin"
          )
        );
      } catch (err) {
        console.error("Failed to load users:", err);
      }
    };

    fetchUsers();
  }, [showUserListModal]);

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
          <h1 className="text-3xl font-bold text-gray-900">
            Admin Control Panel
          </h1>

          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/dashboard")}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
              Go to Employee Dashboard
            </button>

            <ShieldCheck className="h-8 w-8 text-yellow-600" />
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* USERS PANEL */}
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <div className="flex items-center gap-3 mb-4">
              <User className="text-gray-700" />
              <h2 className="text-xl font-semibold text-gray-900">
                Manage Users
              </h2>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Create User</span>
                <button
                  onClick={() => setShowCreateUserModal(true)}
                  className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 text-sm"
                >
                  Add
                </button>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Reset User Password</span>
                <button
                  onClick={() => setShowResetModal(true)}
                  className="px-3 py-1 bg-blue-600 text-white rounded text-sm"
                >
                  Reset
                </button>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Change User Role</span>
                <button
                  onClick={() => setShowRoleModal(true)}
                  className="px-3 py-1 bg-gray-800 text-white rounded text-sm"
                >
                  Edit
                </button>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Deactivate User</span>
                <button
                  onClick={() => setShowDeactivateModal(true)}
                  className="px-3 py-1 bg-red-600 text-white rounded text-sm"
                >
                  Deactivate
                </button>
              </div>
            </div>
          </div>

          {/* PROJECTS PANEL */}
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <div className="flex items-center gap-3 mb-4">
              <Folder className="text-gray-700" />
              <h2 className="text-xl font-semibold text-gray-900">
                Manage Projects
              </h2>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Update Project</span>
                <button
                  onClick={() => setShowUpdateProjectModal(true)}
                  className="px-3 py-1 bg-blue-600 text-white rounded text-sm"
                >
                  Edit
                </button>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Delete Project</span>
                <button
                  onClick={() => setShowDeleteProjectModal(true)}
                  className="px-3 py-1 bg-red-600 text-white rounded text-sm"
                >
                  Delete
                </button>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Lock / Unlock Project</span>
                <button
                  onClick={() => setShowToggleLockModal(true)}
                  className="px-3 py-1 bg-yellow-600 text-white rounded text-sm"
                >
                  Toggle
                </button>
              </div>
            </div>
          </div>

          {/* SYSTEM PANEL */}
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <div className="flex items-center gap-3 mb-4">
              <Settings className="text-gray-700" />
              <h2 className="text-xl font-semibold text-gray-900">
                System Tools
              </h2>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700">List Users</span>
              <button
                onClick={() => setShowUserListModal(true)}
                className="px-3 py-1 bg-purple-600 text-white rounded text-sm hover:bg-purple-700"
              >
                List
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">View System Health</span>
                <button
                  onClick={() => setShowSystemHealthModal(true)}
                  className="px-3 py-1 bg-blue-600 text-white rounded text-sm"
                >
                  Open
                </button>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Audit Logs</span>
                <button
                  onClick={() => setShowAuditLogsModal(true)}
                  className="px-3 py-1 bg-gray-800 text-white rounded text-sm"
                >
                  View
                </button>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Webhook Monitor</span>
                <button
                  onClick={() => setShowWebhookMonitorModal(true)}
                  className="px-3 py-1 bg-yellow-600 text-white rounded text-sm"
                >
                  Inspect
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ---------------- MODALS ---------------- */}
        {showCreateUserModal && (
          <AdminModal
            title="Create New User"
            onClose={() => setShowCreateUserModal(false)}
          >
            <CreateUserForm
              newUserName={newUserName}
              setNewUserName={setNewUserName}
              newUserEmail={newUserEmail}
              setNewUserEmail={setNewUserEmail}
              newUserPassword={newUserPassword}
              setNewUserPassword={setNewUserPassword}
              newUserRole={newUserRole}
              setNewUserRole={setNewUserRole}
              createUserError={createUserError}
              createUserSuccess={createUserSuccess}
              setCreateUserError={setCreateUserError}
              setCreateUserSuccess={setCreateUserSuccess}
              closeModal={() => setShowCreateUserModal(false)}
            />
          </AdminModal>
        )}

        {showResetModal && (
          <AdminModal
            title="Reset User Password"
            onClose={() => setShowResetModal(false)}
          >
            <p className="text-gray-700">
              Password reset functionality coming soon.
            </p>
          </AdminModal>
        )}

        {showRoleModal && (
          <AdminModal
            title="Change User Role"
            onClose={() => setShowRoleModal(false)}
          >
            <p className="text-gray-700">Role editing UI coming soon.</p>
          </AdminModal>
        )}

        {showDeactivateModal && (
          <AdminModal
            title="Deactivate User"
            onClose={() => setShowDeactivateModal(false)}
          >
            <div className="space-y-4">
              {deactivateError && (
                <p className="text-red-600 text-sm">{deactivateError}</p>
              )}
              {deactivateSuccess && (
                <p className="text-green-600 text-sm">{deactivateSuccess}</p>
              )}

              <div>
                <label className="block text-sm font-medium mb-1">
                  User Email
                </label>
                <input
                  type="email"
                  className="w-full border rounded px-3 py-2"
                  placeholder="user@example.com"
                  value={deactivateEmail}
                  onChange={(e) => setDeactivateEmail(e.target.value)}
                />
              </div>

              <button
                onClick={async () => {
                  setDeactivateError("");
                  setDeactivateSuccess("");

                  try {
                    await authApi.deactivateUser(deactivateEmail);
                    setDeactivateSuccess("User successfully deactivated!");
                    setDeactivateEmail("");

                    setTimeout(() => setShowDeactivateModal(false), 800);
                  } catch (err: any) {
                    setDeactivateError(
                      err?.response?.data?.detail ||
                      "Failed to deactivate user."
                    );
                  }
                }}
                className="w-full py-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Deactivate
              </button>
            </div>
          </AdminModal>
        )}

        {showUpdateProjectModal && (
          <AdminModal
            title="Update Project"
            onClose={() => setShowUpdateProjectModal(false)}
          >
            <p className="text-gray-700">Project update UI will go here.</p>
          </AdminModal>
        )}

        {showDeleteProjectModal && (
          <AdminModal
            title="Delete Project"
            onClose={() => setShowDeleteProjectModal(false)}
          >
            <p className="text-gray-700">
              Project delete confirmation goes here.
            </p>
          </AdminModal>
        )}

        {showToggleLockModal && (
          <AdminModal
            title="Lock or Unlock Project"
            onClose={() => setShowToggleLockModal(false)}
          >
            <p className="text-gray-700">Lock/unlock options go here.</p>
          </AdminModal>
        )}

        {showSystemHealthModal && (
          <AdminModal
            title="System Health"
            onClose={() => setShowSystemHealthModal(false)}
          >
            <p className="text-gray-700">System monitoring UI coming soon.</p>
          </AdminModal>
        )}

        {showAuditLogsModal && (
          <AdminModal
            title="Audit Logs"
            onClose={() => setShowAuditLogsModal(false)}
          >
            <p className="text-gray-700">Audit log viewing UI coming soon.</p>
          </AdminModal>
        )}

        {showWebhookMonitorModal && (
          <AdminModal
            title="Webhook Monitor"
            onClose={() => setShowWebhookMonitorModal(false)}
          >
            <p className="text-gray-700">Webhook details coming soon.</p>
          </AdminModal>
        )}
        {showUserListModal && (
          <AdminModal
            title="Employee & Admin Users"
            onClose={() => setShowUserListModal(false)}
          >
            <div className="space-y-2 max-h-64 overflow-y-auto text-gray-800">
              {systemUsers.length === 0 ? (
                <p>No users found.</p>
              ) : (
                systemUsers.map((u: any) => (
                  <div
                    key={u.id}
                    className="p-3 border rounded flex flex-col bg-gray-50"
                  >
                    <div className="flex justify-between">
                      <span className="font-medium">{u.full_name}</span>
                      <span className="text-sm text-gray-500">{u.role}</span>
                    </div>
                    <div className="text-sm text-gray-600 mt-1">{u.email}</div>
                  </div>
                ))
              )}
            </div>
          </AdminModal>
        )}
      </div>
    </div>
  );
}
