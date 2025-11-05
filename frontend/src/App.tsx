import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import NewProject from "./pages/NewProject";
import { ProjectsProvider } from "./components/ProjectsList";
import ProjectPage from "./pages/ProjectPage";
import Login from "./pages/Login";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
    <ProjectsProvider>
      <nav className="site-nav">
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/login">Login</Link>
      </nav>
      <Routes>
        <Route path="/" element={<h1>Landing Page Placeholder</h1>} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/new-project" element={<NewProject />} />
        <Route path="/projects/:id" element={<ProjectPage />} />
      </Routes>
      </ProjectsProvider>
    </BrowserRouter>
  );
}

export default App;
