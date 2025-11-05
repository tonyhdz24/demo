import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useProjects } from "../components/ProjectsList";
import CreateProjectModal from "../components/CreateProjectModal";
import ProjectsList from "../components/ProjectsList";
import "./Dashboard.css";

export default function Dashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { addProject } = useProjects();
  const navigate = useNavigate();

  const handleCreateProject = async (newProject: { 
    title: string; 
    description: string; 
    company: string;
  }) => {
    // Transform the data to match addProject
    const createdProject = await addProject({
      title: newProject.title,
      order_number: newProject.title,  
      description: newProject.description,
      company: newProject.company,
      locked: false,  
      updated_at: undefined,  
    });
    
    setIsModalOpen(false);
    
    // Navigate to the new project page if creation was successful
    if (createdProject) {
      navigate(`/projects/${createdProject.id}`);
    }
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