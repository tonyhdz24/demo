import { Link } from "react-router-dom";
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
          <p>
            Welcome to the dashboard. This will be the main hub created for shop users!
          </p>
        </div>
      </main>
    </div>
  );
}
