import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../services/api";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const Dashboard = () => {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    students: 0,
    books: 0,
    issued: 0,
  });

  const [loading, setLoading] = useState(true);

  // FETCH STATS
  const fetchStats = async () => {
    try {
      setLoading(true);

      const res = await API.get("/stats");

      setStats(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  // PREMIUM CARD
  const StatCard = ({
    title,
    value,
    icon,
    gradient,
    glow,
  }) => (
    <div
      className="
        relative overflow-hidden
        rounded-[35px]
        p-8
        bg-white/10
        backdrop-blur-2xl
        border border-white/10
        shadow-[0_20px_80px_rgba(0,0,0,0.25)]
        hover:scale-[1.04]
        hover:-translate-y-3
        transition-all duration-500
        group
      "
    >
      {/* GLOW */}
      <div
        className={`
          absolute -top-10 -right-10
          w-40 h-40
          ${glow}
          blur-3xl
          opacity-30
        `}
      />

      {/* ICON */}
      <div
        className={`
          w-20 h-20
          rounded-3xl
          flex items-center justify-center
          text-4xl text-white
          shadow-2xl
          ${gradient}
        `}
      >
        {icon}
      </div>

      {/* TITLE */}
      <p className="mt-6 text-gray-300 tracking-[3px] uppercase text-sm">
        {title}
      </p>

      {/* VALUE */}
      <h1 className="text-6xl font-black text-white mt-2">
        {loading ? "..." : value}
      </h1>

      {/* BOTTOM LINE */}
      <div
        className={`
          absolute bottom-0 left-0
          w-full h-[4px]
          ${gradient}
        `}
      />
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#050816] overflow-hidden relative">

      {/* BACKGROUND EFFECTS */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-600/20 blur-[120px] rounded-full" />

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/20 blur-[120px] rounded-full" />

      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN */}
      <div className="flex-1 ml-72 relative z-10">

        {/* NAVBAR */}
        <Navbar />

        {/* CONTENT */}
        <div className="p-10">

          {/* HERO SECTION */}
          <div className="mb-14">

            <div
              className="
                inline-block
                px-5 py-2
                rounded-full
                bg-white/10
                border border-white/10
                backdrop-blur-xl
                text-purple-300
                text-sm
                tracking-widest
                uppercase
              "
            >
              Premium Library Dashboard
            </div>

            <h1
              className="
                text-7xl
                font-black
                text-white
                mt-6
                leading-tight
              "
            >
              Future Of <br />

              <span
                className="
                  bg-gradient-to-r
                  from-purple-400
                  via-pink-400
                  to-cyan-400
                  bg-clip-text
                  text-transparent
                "
              >
                Library Management
              </span>
            </h1>

            <p className="text-gray-400 mt-6 text-lg max-w-2xl leading-8">
              Manage students, books and issued records in a futuristic
              premium dashboard experience.
            </p>

          </div>

          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

            <StatCard
              title="Total Students"
              value={stats.students}
              icon="🎓"
              gradient="bg-gradient-to-r from-purple-500 to-pink-500"
              glow="bg-purple-500"
            />

            <StatCard
              title="Total Books"
              value={stats.books}
              icon="📚"
              gradient="bg-gradient-to-r from-cyan-500 to-blue-500"
              glow="bg-cyan-500"
            />

            <StatCard
              title="Issued Books"
              value={stats.issued}
              icon="📤"
              gradient="bg-gradient-to-r from-pink-500 to-red-500"
              glow="bg-pink-500"
            />

          </div>

          {/* BOTTOM GRID */}
          <div className="grid md:grid-cols-2 gap-10 mt-16">

            {/* ANALYTICS */}
            <div
              className="
                relative overflow-hidden
                rounded-[35px]
                bg-white/10
                backdrop-blur-2xl
                border border-white/10
                p-8
                shadow-[0_20px_80px_rgba(0,0,0,0.25)]
              "
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-400/20 blur-3xl rounded-full" />

              <h2 className="text-3xl font-bold text-white">
                📊 Analytics
              </h2>

              <p className="text-gray-400 mt-3 leading-7">
                Track performance and monitor your library system with
                luxury visual analytics.
              </p>

              {/* FAKE CHART */}
              <div className="mt-10 flex items-end gap-4 h-56">

                <div className="w-12 h-24 rounded-t-3xl bg-gradient-to-t from-purple-500 to-pink-500" />

                <div className="w-12 h-40 rounded-t-3xl bg-gradient-to-t from-cyan-500 to-blue-500" />

                <div className="w-12 h-32 rounded-t-3xl bg-gradient-to-t from-pink-500 to-red-500" />

                <div className="w-12 h-52 rounded-t-3xl bg-gradient-to-t from-purple-500 to-indigo-500" />

                <div className="w-12 h-44 rounded-t-3xl bg-gradient-to-t from-cyan-500 to-teal-500" />

              </div>
            </div>

            {/* QUICK ACTIONS */}
            <div
              className="
                relative overflow-hidden
                rounded-[35px]
                bg-white/10
                backdrop-blur-2xl
                border border-white/10
                p-8
                shadow-[0_20px_80px_rgba(0,0,0,0.25)]
              "
            >
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-pink-400/20 blur-3xl rounded-full" />

              <h2 className="text-3xl font-bold text-white">
                ⚡ Quick Actions
              </h2>

              <p className="text-gray-400 mt-3">
                Navigate instantly through the system.
              </p>

              {/* BUTTONS */}
              <div className="mt-10 flex flex-col gap-5">

                <button
                  onClick={() => navigate("/students")}
                  className="
                    p-5 rounded-2xl
                    bg-gradient-to-r
                    from-purple-500 to-pink-500
                    text-white font-semibold text-lg
                    shadow-2xl
                    hover:scale-105
                    transition duration-300
                  "
                >
                  ➕ Add Student
                </button>

                <button
                  onClick={() => navigate("/books")}
                  className="
                    p-5 rounded-2xl
                    bg-gradient-to-r
                    from-cyan-500 to-blue-500
                    text-white font-semibold text-lg
                    shadow-2xl
                    hover:scale-105
                    transition duration-300
                  "
                >
                  📚 Add Book
                </button>

                <button
                  onClick={() => navigate("/issue")}
                  className="
                    p-5 rounded-2xl
                    bg-gradient-to-r
                    from-pink-500 to-red-500
                    text-white font-semibold text-lg
                    shadow-2xl
                    hover:scale-105
                    transition duration-300
                  "
                >
                  📤 Issue Book
                </button>

              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Dashboard;