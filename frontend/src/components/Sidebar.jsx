import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-[#0b1220] text-white p-5">

      <h1 className="text-2xl font-bold mb-6">
        📚 Library
      </h1>

      <nav className="flex flex-col gap-4">

        <Link to="/dashboard">🏠 Dashboard</Link>
        <Link to="/students">👨‍🎓 Students</Link>
        <Link to="/books">📚 Books</Link>
        <Link to="/issue">📤 Issue</Link>

      </nav>

    </div>
  );
};

export default Sidebar;