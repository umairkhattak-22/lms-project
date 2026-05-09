import { useEffect, useState } from "react";
import API from "../services/api";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const Students = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    student_id: "",
    full_name: "",
    father_name: "",
    email: "",
    phone: "",
    cnic: "",
    gender: "",
    dob: "",
    department: "",
    semester: "",
    section: "",
    address: "",
    city: "",
    admission_date: "",
  });

  const fetchStudents = async () => {
    try {
      const res = await API.get("/students");
      setStudents(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.log(err);
      setStudents([]);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const addStudent = async () => {
    if (!form.student_id || !form.full_name) {
      alert("Student ID & Name required");
      return;
    }

    try {
      setLoading(true);

      await API.post("/students", form);

      setForm({
        student_id: "",
        full_name: "",
        father_name: "",
        email: "",
        phone: "",
        cnic: "",
        gender: "",
        dob: "",
        department: "",
        semester: "",
        section: "",
        address: "",
        city: "",
        admission_date: "",
      });

      fetchStudents();
    } catch (err) {
      console.log(err);
      alert("Failed to add student");
    } finally {
      setLoading(false);
    }
  };

  const deleteStudent = async (id) => {
    if (!window.confirm("Delete this student?")) return;

    await API.delete(`/students/${id}`);
    fetchStudents();
  };

  return (
    <div className="flex min-h-screen bg-[#050816] relative overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/20 blur-[120px] rounded-full" />

      <Sidebar />

      <div className="flex-1 ml-72 relative z-10">

        <Navbar />

        <div className="p-10">

          {/* HEADER */}
          <div className="mb-12">

            <div className="inline-block px-4 py-2 text-sm text-cyan-300 bg-white/10 border border-white/10 rounded-full backdrop-blur-xl">
              Premium Student System
            </div>

            <h1 className="text-6xl font-black text-white mt-5">
              Students <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Management Panel
              </span>
            </h1>

            <p className="text-gray-400 mt-4 max-w-2xl">
              Manage student records with futuristic 3D dashboard UI.
            </p>

          </div>

          {/* FORM CARD */}
          <div className="relative p-8 rounded-[35px] bg-white/10 backdrop-blur-2xl border border-white/10 shadow-2xl overflow-hidden">

            <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-400/20 blur-3xl rounded-full" />

            <div className="grid md:grid-cols-4 gap-4">

              {Object.keys(form).map((key) => (
                <input
                  key={key}
                  type={key.includes("date") || key === "dob" ? "date" : "text"}
                  placeholder={key.replace("_", " ").toUpperCase()}
                  value={form[key]}
                  onChange={(e) =>
                    setForm({ ...form, [key]: e.target.value })
                  }
                  className="
                    p-4 rounded-2xl
                    bg-white/10
                    border border-white/10
                    text-white
                    placeholder-gray-400
                    outline-none
                    focus:ring-2 focus:ring-cyan-400
                    backdrop-blur-xl
                  "
                />
              ))}

            </div>

            <button
              onClick={addStudent}
              disabled={loading}
              className="
                mt-8 px-10 py-4
                rounded-2xl
                bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500
                text-white font-semibold
                shadow-xl
                hover:scale-105 transition
              "
            >
              {loading ? "Adding..." : "➕ Add Student"}
            </button>

          </div>

          {/* TABLE */}
          <div className="mt-12 relative rounded-[35px] bg-white/10 backdrop-blur-2xl border border-white/10 shadow-2xl overflow-hidden">

            <div className="p-8 border-b border-white/10">
              <h2 className="text-3xl text-white font-bold">
                👨‍🎓 Students Database
              </h2>
              <p className="text-gray-400 mt-2">
                All registered students list
              </p>
            </div>

            <div className="overflow-x-auto">

              <table className="w-full text-white">

                <thead className="bg-white/5 text-gray-300 text-sm uppercase tracking-wider">
                  <tr>
                    <th className="p-5 text-left">ID</th>
                    <th>Name</th>
                    <th>Dept</th>
                    <th>Phone</th>
                    <th>City</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>

                  {students.length > 0 ? (
                    students.map((s) => (
                      <tr
                        key={s.id}
                        className="border-t border-white/10 hover:bg-white/5 transition"
                      >
                        <td className="p-5 font-semibold text-cyan-300">
                          {s.student_id}
                        </td>

                        <td className="text-white font-medium">
                          {s.full_name}
                        </td>

                        <td>
                          <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-400/20 text-xs">
                            {s.department}
                          </span>
                        </td>

                        <td className="text-gray-300">{s.phone}</td>

                        <td className="text-gray-300">{s.city}</td>

                        <td>
                          <button
                            onClick={() => deleteStudent(s.id)}
                            className="px-4 py-2 rounded-xl bg-gradient-to-r from-red-500 to-pink-500 text-white hover:scale-105 transition"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="text-center p-10 text-gray-400">
                        No students found
                      </td>
                    </tr>
                  )}

                </tbody>

              </table>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Students;