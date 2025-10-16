import { Link } from "react-router-dom";
import ProjectsList from "../components/ProjectsList";
import "./Dashboard.css";

export default function Dashboard() {
  return (
    <div className="dashboard-root">
      <header className="dashboard-header">
        <h1 className="dashboard-title">Employee Dashboard</h1>
        <Link to="/dashboard/new-project" className="dashboard-cta">
        Create New Project 
        </Link>
      </header>

      <main className="dashboard-main">
        <div className="panel">
          <h2>Current Projects</h2>
          <ProjectsList />
        </div>
      </main>
    </div>
  );
}
