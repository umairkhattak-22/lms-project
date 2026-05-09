import { useEffect, useState } from "react";
import API from "../services/api";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const Issue = () => {
  const [issued, setIssued] = useState([]);
  const [students, setStudents] = useState([]);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    student_id: "",
    book_id: "",
    issue_date: "",
    return_date: "",
  });

  // FETCH ISSUED
  const fetchIssued = async () => {
    try {
      const res = await API.get("/issued");
      setIssued(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // FETCH DATA
  const fetchData = async () => {
    try {
      const s = await API.get("/students");
      const b = await API.get("/books");

      setStudents(s.data);
      setBooks(b.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchIssued();
    fetchData();
  }, []);

  // ISSUE BOOK
  const issueBook = async () => {
    if (!form.student_id || !form.book_id) {
      alert("Select Student & Book");
      return;
    }

    try {
      setLoading(true);

      await API.post("/issue", {
        student_id: Number(form.student_id),
        book_id: Number(form.book_id),
        issue_date: form.issue_date,
        return_date: form.return_date,
      });

      setForm({
        student_id: "",
        book_id: "",
        issue_date: "",
        return_date: "",
      });

      fetchIssued();
    } catch (err) {
      console.log(err.response?.data || err);

      alert(err.response?.data?.message || "Error");
    } finally {
      setLoading(false);
    }
  };

  // RETURN BOOK
  const returnBook = async (id) => {
    await API.put(`/return/${id}`);
    fetchIssued();
  };

  return (
    <div className="flex min-h-screen bg-[#050816] overflow-hidden relative">

      {/* BACKGROUND EFFECTS */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-pink-500/20 blur-[120px] rounded-full" />

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/20 blur-[120px] rounded-full" />

      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN */}
      <div className="flex-1 ml-72 relative z-10">

        {/* NAVBAR */}
        <Navbar />

        {/* CONTENT */}
        <div className="p-10">

          {/* HERO */}
          <div className="mb-12">

            <div
              className="
                inline-block
                px-5 py-2
                rounded-full
                bg-white/10
                border border-white/10
                backdrop-blur-xl
                text-pink-300
                text-sm
                tracking-widest
                uppercase
              "
            >
              Premium Issue Management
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
              Smart Book <br />

              <span
                className="
                  bg-gradient-to-r
                  from-pink-400
                  via-purple-400
                  to-cyan-400
                  bg-clip-text
                  text-transparent
                "
              >
                Issue System
              </span>
            </h1>

            <p className="text-gray-400 mt-6 text-lg max-w-2xl leading-8">
              Manage book issuing and returning with futuristic
              premium 3D dashboard experience.
            </p>

          </div>

          {/* GLASS FORM */}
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
            {/* GLOW */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-pink-400/20 blur-3xl rounded-full" />

            <div className="grid md:grid-cols-4 gap-5">

              {/* STUDENT */}
              <select
                value={form.student_id}
                onChange={(e) =>
                  setForm({
                    ...form,
                    student_id: e.target.value,
                  })
                }
                className="
                  p-4 rounded-2xl
                  bg-white/10
                  border border-white/10
                  text-white
                  outline-none
                  focus:ring-2 focus:ring-pink-400
                  backdrop-blur-xl
                "
              >
                <option className="text-black" value="">
                  👨‍🎓 Select Student
                </option>

                {students.map((s) => (
                  <option
                    className="text-black"
                    key={s.id}
                    value={s.id}
                  >
                    {s.full_name}
                  </option>
                ))}
              </select>

              {/* BOOK */}
              <select
                value={form.book_id}
                onChange={(e) =>
                  setForm({
                    ...form,
                    book_id: e.target.value,
                  })
                }
                className="
                  p-4 rounded-2xl
                  bg-white/10
                  border border-white/10
                  text-white
                  outline-none
                  focus:ring-2 focus:ring-cyan-400
                  backdrop-blur-xl
                "
              >
                <option className="text-black" value="">
                  📚 Select Book
                </option>

                {books.map((b) => (
                  <option
                    className="text-black"
                    key={b.id}
                    value={b.id}
                  >
                    {b.book_title}
                  </option>
                ))}
              </select>

              {/* ISSUE DATE */}
              <input
                type="date"
                value={form.issue_date}
                onChange={(e) =>
                  setForm({
                    ...form,
                    issue_date: e.target.value,
                  })
                }
                className="
                  p-4 rounded-2xl
                  bg-white/10
                  border border-white/10
                  text-white
                  outline-none
                  focus:ring-2 focus:ring-purple-400
                  backdrop-blur-xl
                "
              />

              {/* RETURN DATE */}
              <input
                type="date"
                value={form.return_date}
                onChange={(e) =>
                  setForm({
                    ...form,
                    return_date: e.target.value,
                  })
                }
                className="
                  p-4 rounded-2xl
                  bg-white/10
                  border border-white/10
                  text-white
                  outline-none
                  focus:ring-2 focus:ring-indigo-400
                  backdrop-blur-xl
                "
              />

            </div>

            {/* BUTTON */}
            <button
              onClick={issueBook}
              disabled={loading}
              className="
                mt-8
                px-10 py-4
                rounded-2xl
                bg-gradient-to-r
                from-pink-500
                via-purple-500
                to-cyan-500
                text-white
                text-lg
                font-semibold
                shadow-2xl
                hover:scale-105
                transition-all duration-300
              "
            >
              {loading ? "Issuing..." : "📤 Issue Book"}
            </button>

          </div>

          {/* TABLE */}
          <div
            className="
              mt-12
              relative overflow-hidden
              rounded-[35px]
              bg-white/10
              backdrop-blur-2xl
              border border-white/10
              shadow-[0_20px_80px_rgba(0,0,0,0.25)]
            "
          >
            {/* GLOW */}
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-cyan-400/20 blur-3xl rounded-full" />

            {/* HEADER */}
            <div className="p-8 border-b border-white/10">

              <h2 className="text-3xl font-bold text-white">
                📚 Issued Books
              </h2>

              <p className="text-gray-400 mt-2">
                Monitor issued and returned books in real time.
              </p>

            </div>

            {/* TABLE */}
            <div className="overflow-x-auto">

              <table className="w-full text-white">

                <thead
                  className="
                    bg-white/5
                    text-gray-300
                    uppercase
                    tracking-wider
                    text-sm
                  "
                >
                  <tr>
                    <th className="p-5 text-left">Student</th>
                    <th>Book</th>
                    <th>Issue Date</th>
                    <th>Return Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>

                  {issued.length > 0 ? (

                    issued.map((i) => (
                      <tr
                        key={i.id}
                        className="
                          border-t border-white/10
                          hover:bg-white/5
                          transition-all duration-300
                        "
                      >
                        <td className="p-5 font-semibold">
                          {i.full_name}
                        </td>

                        <td className="text-cyan-300 font-medium">
                          {i.book_title}
                        </td>

                        <td>{i.issue_date}</td>

                        <td>{i.return_date}</td>

                        {/* STATUS */}
                        <td>
                          <span
                            className={`
                              px-4 py-2
                              rounded-full
                              text-sm
                              font-medium
                              ${
                                i.status === "Returned"
                                  ? "bg-green-500/20 text-green-300 border border-green-400/20"
                                  : "bg-yellow-500/20 text-yellow-300 border border-yellow-400/20"
                              }
                            `}
                          >
                            {i.status}
                          </span>
                        </td>

                        {/* BUTTON */}
                        <td>

                          {i.status !== "Returned" && (
                            <button
                              onClick={() => returnBook(i.id)}
                              className="
                                px-5 py-2
                                rounded-xl
                                bg-gradient-to-r
                                from-green-500
                                to-emerald-500
                                text-white
                                shadow-xl
                                hover:scale-105
                                transition-all duration-300
                              "
                            >
                              Return
                            </button>
                          )}

                        </td>
                      </tr>
                    ))

                  ) : (

                    <tr>
                      <td
                        colSpan="6"
                        className="text-center p-10 text-gray-400"
                      >
                        No issued books found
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

export default Issue;