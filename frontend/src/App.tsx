import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import NewProject from "./pages/NewProject";

function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: "1rem", background: "#eee" }}>
        <Link to="/" style={{ marginRight: "1rem" }}>Home</Link>
        <Link to="/dashboard">Dashboard</Link>
      </nav>

      <Routes>
        <Route path="/" element={<h1>Landing Page Placeholder</h1>} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/new-project" element={<NewProject />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
