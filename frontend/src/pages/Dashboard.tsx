import { useState } from "react";
import { useProjects } from "../components/ProjectsList";
import CreateProjectModal from "../components/CreateProjectModal";
import ProjectsList from "../components/ProjectsList";
import "./Dashboard.css";

export default function Dashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { addProject } = useProjects();

  const handleCreateProject = (newProject: { 
    title: string; 
    description: string; 
    company: string;
  }) => {
    // Transform the data to match addProject
    addProject({
      title: newProject.title,
      order_number: newProject.title,  
      description: newProject.description,
      company: newProject.company,
      locked: false,  
      updated_at: undefined,  
    });
    setIsModalOpen(false);
  };

  return (
    <div className="dashboard-root">
      <header className="dashboard-header">
        <h1 className="dashboard-title">Employee Dashboard</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="dashboard-cta"
        >
          Create New Project
        </button>
      </header>
      <main className="dashboard-main">
        <div className="panel">
          <h2>Current Projects</h2>
          <ProjectsList />
        </div>
      </main>

      {isModalOpen && (
        <CreateProjectModal
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleCreateProject}
        />
      )}
    </div>
  );
}