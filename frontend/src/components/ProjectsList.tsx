import { useState, createContext, useContext, type ReactNode } from 'react';
import { useNavigate } from "react-router-dom";
import "./ProjectsList.css";

interface Project {
    id: string;
    title: string;
    description: string;
    clientName: string;
    status: 'active' | 'pending' | 'completed';
    createdAt: string;

}


interface ProjectsContextType {
    projects: Project[];
    addProject: (project: Omit<Project, 'id' | 'status' | 'createdAt'>) => void;
    getProjectById: (id: string) => Project | undefined; 
}

const ProjectsContext = createContext<ProjectsContextType | undefined>(undefined);

export function ProjectsProvider({ children }: { children: ReactNode }) {
    const [projects, setProjects] = useState<Project[]>([

        {
            id: '1',
            title: 'Project Alpha',
            description: 'A project about building a new feature.',
            clientName: 'Client A',
            status: 'active',
            createdAt: new Date().toISOString(),
        },
        {
            id: '2',
            title: 'Project Beta',
            description: 'A project about improving performance.',
            clientName: 'Client B',
            status: 'pending',
            createdAt: new Date().toISOString(),
        },
        {
            id: '3',
            title: 'Project Gamma',
            description: 'A project about redesigning the user interface.',
            clientName: 'Client C',
            status: 'completed',
            createdAt: new Date().toISOString(),
        }
    ]);

    const addProject = (newProject: Omit<Project, 'id' | 'status' | 'createdAt'>) => {
        const project: Project = {
            ...newProject,
            id: crypto.randomUUID(),
            status: 'active',
            createdAt: new Date().toISOString(),
        };
        setProjects([project, ...projects]);
    };

    const getProjectById = (id: string) => {
        return projects.find(p => p.id === id);
    };

    return (
        <ProjectsContext.Provider value={{ projects, addProject, getProjectById }}>
            {children}
        </ProjectsContext.Provider>
    );
}

//Hook for projects context
export function useProjects() {
    const context = useContext(ProjectsContext);
    if (!context) {
        throw new Error('useProjects must be used within a ProjectsProvider');
    }
    return context;
}

export default function ProjectsList() {
    const navigate = useNavigate();
    const { projects } = useProjects();

    if (projects.length === 0) {
        return (
            <div className="empty-state">
                <p>No projects yet. Create a project to get started!</p>
            </div>
        )
    }
    return (
        <div className="projects-list">
            {projects.map((project) => (
                <button
                    key={project.id}
                    className="project-card"
                    onClick={() => navigate(`/project/${project.id}`)}
                >
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <span className={`status ${project.status}`}>{project.status}</span>
                </button>
            ))}
        </div>
    );
}