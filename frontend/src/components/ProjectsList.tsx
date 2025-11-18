import { useState, createContext, useContext, type ReactNode, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { jobsApi } from '../services/jobsApi';
import "./ProjectsList.css";

interface Project {
  id: string;
  title: string;
  order_number: string;
  description: string;
  company: string;
  locked: boolean;
  updated_at?: string;
  status: 'DRAFT' | 'REVIEWED' | 'MODIFIED' | 'APPROVED' | 'FULFILLED';
  created_at: string;
}

interface ProjectsContextType {
  projects: Project[];
  addProject: (project: Omit<Project, 'id' | 'status' | 'created_at'>) => Promise<Project | null>;
  getProjectById: (id: string) => Project | undefined;
  deleteProject: (id: string) => Promise<void>;        // ← added
  loading: boolean;
  error: string | null;
}

const ProjectsContext = createContext<ProjectsContextType | undefined>(undefined);

// ======================================================
// PROVIDER
// ======================================================
export function ProjectsProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load projects on mount
  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const data = await jobsApi.getAll();

      // Transform backend data to frontend format
      const transformedProjects = data.map((job: any) => ({
        id: job.id,
        title: job.order_number,
        order_number: job.order_number,
        description: job.description || "",
        company: job.company || "",
        locked: job.locked,
        updated_at: job.updated_at,
        status: job.status,
        created_at: job.created_at,
      }));

      setProjects(transformedProjects);
      setError(null);
    } catch (err) {
      console.error("Failed to fetch projects:", err);
      setError("Failed to load projects");
    } finally {
      setLoading(false);
    }
  };

  // ======================================================
  // ADD PROJECT
  // ======================================================
  const addProject = async (
    newProject: Omit<Project, "id" | "status" | "created_at">
  ): Promise<Project | null> => {
    try {
      const createdProject = await jobsApi.create({
        order_number: newProject.title,
        status: "DRAFT",
        locked: newProject.locked,
        company: newProject.company,
        created_by: null,
        assigned_to: null,
      });

      const frontendProject: Project = {
        id: createdProject.id,
        title: createdProject.order_number,
        order_number: createdProject.order_number,
        description: newProject.description || "",
        company: createdProject.company || "",
        locked: createdProject.locked,
        updated_at: createdProject.updated_at,
        status: createdProject.status,
        created_at: createdProject.created_at,
      };

      setProjects([frontendProject, ...projects]);
      return frontendProject;
    } catch (err) {
      console.error("Failed to create project:", err);
      alert("Failed to create project");
      return null;
    }
  };

  const deleteProject = async (id: string): Promise<void> => {     // ← added
    try {
      await jobsApi.delete(id);                                    // backend delete
      setProjects(prev => prev.filter(p => p.id !== id));          // local state update
    } catch (err) {
      console.error("Failed to delete project:", err);
      alert("Failed to delete project");
    }
  };

  const getProjectById = (id: string) => {
    return projects.find((p) => p.id === id);
  };

  return (
    <ProjectsContext.Provider value={{
      projects,
      addProject,
      getProjectById,
      deleteProject,        // ← exposed
      loading,
      error
    }}>
      {children}
    </ProjectsContext.Provider>
  );
}

// Hook to use context
export function useProjects() {
  const context = useContext(ProjectsContext);
  if (!context) {
    throw new Error("useProjects must be used within a ProjectsProvider");
  }
  return context;
}

// ======================================================
// DEFAULT PROJECT LIST UI
// ======================================================
export default function ProjectsList() {
  const navigate = useNavigate();
  const { projects, loading, error } = useProjects();

  if (loading) {
    return <div className="loading">Loading projects...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  if (projects.length === 0) {
    return (
      <div className="empty-state">
        <p>No projects yet. Create a project to get started!</p>
      </div>
    );
  }

  return (
    <div className="projects-list">
      {projects.map((project) => (
        < button
          key={project.id}
          className="project-card"
          onClick={() => navigate(`/projects/${project.id}`)}
        >
          <h3>{project.title}</h3>
          <p className="client-name">{project.company}</p>
          <p>{project.description}</p>
          <span className={`status ${project.status}`}>{project.status}</span>
        </button>
      ))
      }
    </div >
  );
}
