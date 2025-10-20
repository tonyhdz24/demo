import { useNavigate } from "react-router-dom";
import "./ProjectsList.css";

interface Project {
    id: string;
    title: string;
    description: string;
    status: 'active' | 'pending' | 'completed';

}

export default function ProjectsList() {
    const navigate = useNavigate();

    const projects: Project[] = [   //This is just mock data for testing will fill this with real api data later
        { id: '1', title: 'Project Alpha', description: 'Description for Project Alpha', status: 'active' },
        { id: '2', title: 'Project Beta', description: 'Description for Project Beta', status: 'pending' },
        { id: '3', title: 'Project Gamma', description: 'Description for Project Gamma', status: 'completed' },
    ];

    return (
        <div className="projects-list">
            {projects.map((project) => (
                <button
                    key={project.id}
                    className="project-card"
                    onClick={() => navigate(`/projects/${project.id}`)}
                >
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <span className={`status ${project.status}`}>{project.status}</span>
                </button>
            ))}
        </div>
    );
}