import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-gray-800 text-white p-4">
        <h1 className="text-xl font-bold">Employee Dashboard</h1>
        <Link
          to="/dashboard/new-project"
          className="mt-2 inline-block bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded"
        >
          Create New Project
        </Link>
      </header>
      <main className="flex-1 p-4">
        <p className="text-gray-600">
          Welcome to the dashboard. Features will appear here based on your role
          (admin, design, fulfillment).
        </p>
      </main>
    </div>
  );
}
