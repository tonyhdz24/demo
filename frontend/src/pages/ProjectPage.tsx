import { useParams, useNavigate } from 'react-router-dom';

// Placeholder for project page not implemented yet

export default function ProjectPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="project-page">
      <button onClick={() => navigate('/dashboard')}>← Back to Dashboard</button>
      <h1>Project #{id}</h1>
      <p>Project workspace will go here</p>
    </div>
  );
}