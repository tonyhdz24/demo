import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useProjects } from "../components/ProjectsList";
import CreateProjectModal from "../components/CreateProjectModal";
import "./Dashboard.css";

export default function Dashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");

  const { projects, addProject, deleteProject } = useProjects();
  const navigate = useNavigate();

  // Filtering logic
  const filteredProjects = projects.filter((p) => {
    const term = search.toLowerCase();
    return (
      p.title.toLowerCase().includes(term) ||
      p.company.toLowerCase().includes(term) ||
      p.order_number.toLowerCase().includes(term)
    );
  });

  // Group by status
  const pending = filteredProjects.filter((p) => p.status === "DRAFT");
  const lockedIn = filteredProjects.filter((p) => p.status === "APPROVED");
  const completed = filteredProjects.filter((p) => p.status === "FULFILLED");

  // Create new project handler
  const handleCreateProject = async (newProject: {
    title: string;
    description: string;
    company: string;
  }) => {
    const created = await addProject({
      title: newProject.title,
      order_number: newProject.title,
      description: newProject.description,
      company: newProject.company,
      locked: false,
      updated_at: undefined,
    });

    setIsModalOpen(false);

    if (created) {
      navigate(`/projects/${created.id}`);
    }
  };

  // =====================
  // DELETE HANDLER
  // =====================
  const handleRightClickDelete = (e: React.MouseEvent, projectId: string, title: string) => {
    e.preventDefault();
    if (confirm(`Delete project "${title}"? This cannot be undone.`)) {
      deleteProject(projectId);
    }
  };

  return (
    <div className="dashboard-root">
      {/* HEADER */}
      <header className="dashboard-header">
        <h1 className="dashboard-title">Employee Dashboard</h1>

        <div className="flex gap-3 items-center">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by Order ID or Client"
            className="border px-3 py-2 rounded-md shadow-sm"
            style={{ minWidth: "250px" }}
          />

          <button
            onClick={() => setIsModalOpen(true)}
            className="dashboard-cta"
          >
            Create New Project
          </button>
        </div>
      </header>

      {/* GRID LAYOUT */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">

        {/* Pending Approval */}
        <div className="status-card">
          <h2 className="status-title">Pending Approval</h2>
          {pending.length === 0 ? (
            <p className="empty">No pending projects</p>
          ) : (
            pending.map((p) => (
              <button
                key={p.id}
                className="project-card"
                onClick={() => navigate(`/projects/${p.id}`)}
                onContextMenu={(e) => handleRightClickDelete(e, p.id, p.title)}
              >
                <h3>{p.title}</h3>
                <p>{p.company}</p>
              </button>
            ))
          )}
        </div>

        {/* Locked In */}
        <div className="status-card">
          <h2 className="status-title">Locked In</h2>
          {lockedIn.length === 0 ? (
            <p className="empty">No approved projects</p>
          ) : (
            lockedIn.map((p) => (
              <button
                key={p.id}
                className="project-card"
                onClick={() => navigate(`/projects/${p.id}`)}
                onContextMenu={(e) => handleRightClickDelete(e, p.id, p.title)}
              >
                <h3>{p.title}</h3>
                <p>{p.company}</p>
              </button>
            ))
          )}
        </div>

        {/* Completed */}
        <div className="status-card">
          <h2 className="status-title">Completed</h2>
          {completed.length === 0 ? (
            <p className="empty">No fulfilled projects</p>
          ) : (
            completed.map((p) => (
              <button
                key={p.id}
                className="project-card"
                onClick={() => navigate(`/projects/${p.id}`)}
                onContextMenu={(e) => handleRightClickDelete(e, p.id, p.title)}
              >
                <h3>{p.title}</h3>
                <p>{p.company}</p>
              </button>
            ))
          )}
        </div>
      </div>

      {/* MODAL */}
      {isModalOpen && (
        <CreateProjectModal
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleCreateProject}
        />
      )}
    </div>
  );
}
