import { useEffect, useState } from "react";
import API from "../services/api";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const Books = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  const [form, setForm] = useState({
    book_title: "",
    author_name: "",
    category: "",
    quantity: "",
  });

  // FETCH BOOKS
  const fetchBooks = async () => {
    try {
      setFetching(true);

      const res = await API.get("/books");

      setBooks(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.log(error);
      setBooks([]);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // ADD BOOK
  const addBook = async () => {
    if (!form.book_title || !form.quantity) {
      alert("Fill required fields");
      return;
    }

    try {
      setLoading(true);

      await API.post("/books", {
        ...form,
        quantity: Number(form.quantity),
      });

      setForm({
        book_title: "",
        author_name: "",
        category: "",
        quantity: "",
      });

      fetchBooks();
    } catch (err) {
      console.log(err);
      alert("Failed to add book");
    } finally {
      setLoading(false);
    }
  };

  // DELETE BOOK
  const deleteBook = async (id) => {
    if (!window.confirm("Delete this book?")) return;

    await API.delete(`/books/${id}`);

    fetchBooks();
  };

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
                text-cyan-300
                text-sm
                tracking-widest
                uppercase
              "
            >
              Premium Book Management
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
              Digital Book <br />

              <span
                className="
                  bg-gradient-to-r
                  from-cyan-400
                  via-blue-400
                  to-purple-400
                  bg-clip-text
                  text-transparent
                "
              >
                Vault System
              </span>
            </h1>

            <p className="text-gray-400 mt-6 text-lg max-w-2xl leading-8">
              Add, manage and organize books with ultra premium
              futuristic UI experience.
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
            <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-400/20 blur-3xl rounded-full" />

            <div className="grid md:grid-cols-4 gap-5">

              {/* BOOK TITLE */}
              <input
                placeholder="📖 Book Title"
                value={form.book_title}
                onChange={(e) =>
                  setForm({
                    ...form,
                    book_title: e.target.value,
                  })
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

              {/* AUTHOR */}
              <input
                placeholder="✍ Author Name"
                value={form.author_name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    author_name: e.target.value,
                  })
                }
                className="
                  p-4 rounded-2xl
                  bg-white/10
                  border border-white/10
                  text-white
                  placeholder-gray-400
                  outline-none
                  focus:ring-2 focus:ring-purple-400
                  backdrop-blur-xl
                "
              />

              {/* CATEGORY */}
              <input
                placeholder="🏷 Category"
                value={form.category}
                onChange={(e) =>
                  setForm({
                    ...form,
                    category: e.target.value,
                  })
                }
                className="
                  p-4 rounded-2xl
                  bg-white/10
                  border border-white/10
                  text-white
                  placeholder-gray-400
                  outline-none
                  focus:ring-2 focus:ring-pink-400
                  backdrop-blur-xl
                "
              />

              {/* QUANTITY */}
              <input
                type="number"
                placeholder="🔢 Quantity"
                value={form.quantity}
                onChange={(e) =>
                  setForm({
                    ...form,
                    quantity: e.target.value,
                  })
                }
                className="
                  p-4 rounded-2xl
                  bg-white/10
                  border border-white/10
                  text-white
                  placeholder-gray-400
                  outline-none
                  focus:ring-2 focus:ring-indigo-400
                  backdrop-blur-xl
                "
              />

            </div>

            {/* BUTTON */}
            <button
              onClick={addBook}
              disabled={loading}
              className="
                mt-8
                px-10 py-4
                rounded-2xl
                bg-gradient-to-r
                from-cyan-500
                via-blue-500
                to-purple-500
                text-white
                text-lg
                font-semibold
                shadow-2xl
                hover:scale-105
                transition-all duration-300
              "
            >
              {loading ? "Adding..." : "➕ Add Book"}
            </button>
          </div>

          {/* BOOK TABLE */}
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
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-400/20 blur-3xl rounded-full" />

            <div className="p-8 border-b border-white/10">

              <h2 className="text-3xl font-bold text-white">
                📚 Library Collection
              </h2>

              <p className="text-gray-400 mt-2">
                View and manage all books in your vault.
              </p>

            </div>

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
                    <th className="p-5 text-left">Book</th>
                    <th>Author</th>
                    <th>Category</th>
                    <th>Quantity</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>

                  {fetching ? (

                    <tr>
                      <td
                        colSpan="5"
                        className="text-center p-10 text-gray-400"
                      >
                        Loading Premium Library...
                      </td>
                    </tr>

                  ) : books.length > 0 ? (

                    books.map((b) => (
                      <tr
                        key={b.id}
                        className="
                          border-t border-white/10
                          hover:bg-white/5
                          transition-all duration-300
                        "
                      >
                        <td className="p-5 font-semibold text-lg">
                          {b.book_title}
                        </td>

                        <td className="text-gray-300">
                          {b.author_name}
                        </td>

                        <td>
                          <span
                            className="
                              px-4 py-2
                              rounded-full
                              text-sm
                              bg-gradient-to-r
                              from-purple-500/20
                              to-pink-500/20
                              border border-purple-400/20
                              text-pink-300
                            "
                          >
                            {b.category}
                          </span>
                        </td>

                        <td className="font-bold text-cyan-300">
                          {b.quantity}
                        </td>

                        <td>
                          <button
                            onClick={() => deleteBook(b.id)}
                            className="
                              px-5 py-2
                              rounded-xl
                              bg-gradient-to-r
                              from-red-500
                              to-pink-500
                              text-white
                              shadow-xl
                              hover:scale-105
                              transition-all duration-300
                            "
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))

                  ) : (

                    <tr>
                      <td
                        colSpan="5"
                        className="text-center p-10 text-gray-400"
                      >
                        No books found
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

export default Books;