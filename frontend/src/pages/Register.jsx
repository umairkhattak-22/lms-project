import { useState } from "react";
import { Link } from "react-router-dom";

const Register = () => {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {

    if (!name || !email || !password) {
      alert("All fields are required");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {

      setLoading(true);

      const res = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      const data = await res.json();

      alert(data.message);

      if (data.message === "User Registered Successfully") {

        setName("");
        setEmail("");
        setPassword("");
        setConfirmPassword("");

      }

    } catch (error) {

      console.log(error);
      alert("Server Error");

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center overflow-hidden relative px-4">

      {/* Animated Background */}
      <div className="absolute inset-0">

        <div className="absolute top-[-120px] left-[-120px] w-[450px] h-[450px] bg-cyan-500/30 rounded-full blur-3xl animate-pulse"></div>

        <div className="absolute bottom-[-150px] right-[-150px] w-[500px] h-[500px] bg-fuchsia-500/30 rounded-full blur-3xl animate-pulse"></div>

        <div className="absolute top-[40%] left-[40%] w-[250px] h-[250px] bg-blue-500/20 rounded-full blur-3xl animate-bounce"></div>

      </div>

      {/* Main Card */}
      <div className="relative group perspective-[2000px]">

        {/* Glow Border */}
        <div className="absolute -inset-[2px] bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 rounded-[40px] blur-lg opacity-70 group-hover:opacity-100 transition duration-500"></div>

        {/* Card */}
        <div className="relative w-[390px] bg-white/10 backdrop-blur-3xl border border-white/20 rounded-[40px] p-8 shadow-[0_20px_80px_rgba(0,0,0,0.6)] transform transition-all duration-700 hover:rotate-y-6 hover:-rotate-x-2 hover:scale-[1.02]">

          {/* Top Icon */}
          <div className="flex justify-center mb-6">

            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center shadow-[0_0_40px_rgba(34,211,238,0.8)] animate-pulse">

              <span className="text-4xl">✨</span>

            </div>

          </div>

          {/* Heading */}
          <h1 className="text-4xl font-extrabold text-center text-white tracking-wide">
            Create Account
          </h1>

          <p className="text-center text-cyan-300 mt-3 mb-8 text-sm">
            Join the future experience 🚀
          </p>

          {/* Name */}
          <div className="relative mb-5">

            <input
              type="text"
              placeholder="Username"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="peer w-full py-4 px-5 rounded-2xl bg-white/10 text-white border border-white/20 outline-none focus:border-cyan-400 transition-all duration-300 placeholder-transparent"
            />

            <label className="absolute left-5 top-4 text-gray-300 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:-top-3 peer-focus:text-sm peer-focus:text-cyan-400 bg-[#0f172a] px-2 rounded">
              Username
            </label>

          </div>

          {/* Email */}
          <div className="relative mb-5">

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="peer w-full py-4 px-5 rounded-2xl bg-white/10 text-white border border-white/20 outline-none focus:border-blue-400 transition-all duration-300 placeholder-transparent"
            />

            <label className="absolute left-5 top-4 text-gray-300 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:-top-3 peer-focus:text-sm peer-focus:text-blue-400 bg-[#0f172a] px-2 rounded">
              Email
            </label>

          </div>

          {/* Password */}
          <div className="relative mb-5">

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="peer w-full py-4 px-5 rounded-2xl bg-white/10 text-white border border-white/20 outline-none focus:border-purple-400 transition-all duration-300 placeholder-transparent"
            />

            <label className="absolute left-5 top-4 text-gray-300 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:-top-3 peer-focus:text-sm peer-focus:text-purple-400 bg-[#0f172a] px-2 rounded">
              Password
            </label>

          </div>

          {/* Confirm Password */}
          <div className="relative mb-7">

            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="peer w-full py-4 px-5 rounded-2xl bg-white/10 text-white border border-white/20 outline-none focus:border-pink-400 transition-all duration-300 placeholder-transparent"
            />

            <label className="absolute left-5 top-4 text-gray-300 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:-top-3 peer-focus:text-sm peer-focus:text-pink-400 bg-[#0f172a] px-2 rounded">
              Confirm Password
            </label>

          </div>

          {/* Button */}
          <button
            onClick={handleRegister}
            disabled={loading}
            className="relative overflow-hidden w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 text-white font-bold tracking-wide shadow-[0_10px_30px_rgba(59,130,246,0.6)] hover:scale-105 transition duration-300"
          >

            <span className="relative z-10">
              {loading ? "Creating..." : "Create Account"}
            </span>

            <div className="absolute inset-0 bg-white/20 opacity-0 hover:opacity-100 transition duration-300"></div>

          </button>

          {/* Login Link */}
          <p className="text-center text-gray-300 mt-7 text-sm">
            Already have an account?{" "}
            <Link
              to="/"
              className="text-cyan-400 font-bold hover:text-cyan-300 transition"
            >
              Login
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Register;