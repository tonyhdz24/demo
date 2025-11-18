import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import NewProject from "./pages/NewProject";
import { ProjectsProvider } from "./components/ProjectsList";
import ProjectPage from "./pages/ProjectPage";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import "./App.css";
import AdminDashboard from "./pages/AdminDashboard";

// ===================================
// TEMPORARY AUTH BYPASS FOR DEVELOPMENT
// ===================================
if (import.meta.env.DEV) {
  if (!localStorage.getItem("token")) {
    localStorage.setItem("token", "dev-token");
  }
  if (!localStorage.getItem("role")) {
    localStorage.setItem("role", "employee"); // or "admin"
  }
}

// =========================
// AUTH PROTECTED ROUTE
// =========================
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem("token");
  if (!token) return <Navigate to="/login" replace />;
  return children;
}

// =========================
// ADMIN-ONLY ROUTE
// =========================
function AdminRoute({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) return <Navigate to="/login" replace />;
  if (role !== "admin") return <Navigate to="/dashboard" replace />;

  return children;
}

// =========================
// LOGOUT BUTTON COMPONENT
// =========================
function LogoutButton() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login", { replace: true });
  };

  return (
    <button className="logout-btn" onClick={handleLogout}>
      Logout
    </button>
  );
}

// =========================
// MAIN APP COMPONENT
// =========================
export default function App() {
  return (
    <BrowserRouter>
      <ProjectsProvider>
        
        {/* SIMPLE TOP NAV – ONLY LOGOUT */}
        <div className="site-nav">
          <LogoutButton />
        </div>

        <Routes>
          {/* Default redirect */}
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Public login page */}
          <Route path="/login" element={<Login />} />

          {/* Dashboard (protected) */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* New Project (protected) */}
          <Route
            path="/dashboard/new-project"
            element={
              <ProtectedRoute>
                <NewProject />
              </ProtectedRoute>
            }
          />

          {/* Individual project page */}
          <Route
            path="/projects/:id"
            element={
              <ProtectedRoute>
                <ProjectPage />
              </ProtectedRoute>
            }
          />

          {/* Admin page */}
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />
        </Routes>

      </ProjectsProvider>
    </BrowserRouter>
  );
}
