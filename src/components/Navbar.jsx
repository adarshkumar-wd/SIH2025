import { Link } from "react-router-dom";

export default function Navbar() {


  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center sticky top-0 z-50">
      <h1 className="text-xl font-bold">Sarthi</h1>
      <div className="space-x-4">
        <Link to="/" className="hover:text-blue-200 transition">
          Home
        </Link>
        <Link to="/dashboard" className="hover:text-blue-200 transition">
          Dashboard
        </Link>
        <Link to="/test" className="hover:text-blue-200 transition">
          Monthly Test
        </Link>
        <Link to="/colleges" className="hover:text-blue-200 transition">
          Colleges
        </Link>
        <Link to="/resources" className="hover:text-blue-200 transition">
          Resources
        </Link>
        <Link to="/jobs" className="hover:text-blue-200 transition">
          Jobs
        </Link>
        <Link to="/community" className="hover:text-blue-200 transition">
          Community
        </Link>
      </div>
    </nav>
  );
}