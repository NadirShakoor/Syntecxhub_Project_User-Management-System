import { useEffect, useState } from "react";
import { FiUser, FiMail, FiLock } from "react-icons/fi";
import { BsSunFill, BsMoonFill } from "react-icons/bs";
import Loader from "./components/Loader"; // Loader component import

function App() {
  const API = "/api/users";
  const auth = "Basic " + btoa("admin:1234");

  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [darkMode, setDarkMode] = useState(false);
  const [loaded, setLoaded] = useState(false); // Loader state

  // Fetch users
  const getUsers = async () => {
    try {
      const res = await fetch(API, { headers: { Authorization: auth } });
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: auth },
      body: JSON.stringify(form),
    });
    setForm({ name: "", email: "", password: "" });
    getUsers();
  };

  const deleteUser = async (id) => {
    await fetch(`${API}/${id}`, { method: "DELETE", headers: { Authorization: auth } });
    getUsers();
  };

  // Show Loader first
  if (!loaded) return <Loader onLoaded={() => setLoaded(true)} />;

  return (
    <div
      className={`min-h-screen flex flex-col items-center p-4 transition-all duration-500
        ${darkMode
          ? "bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white"
          : "bg-gradient-to-br from-gray-100 via-gray-50 to-gray-200 text-gray-900"
        }`}
    >
      {/* Title */}
      <h1
        style={{ fontFamily: "'Orbitron', sans-serif" }}
        className="text-3xl md:text-4xl font-bold mb-1 text-center drop-shadow-lg tracking-wide"
      >
        User Management System
      </h1>

      {/* Author */}
      <p
        className={`text-center text-xs sm:text-sm md:text-base italic mb-5 tracking-widest
          ${darkMode ? "text-gray-300" : "text-gray-600"}`}
      >
        <span style={{ fontFamily: "Pacifico, cursive" }}>
          ✨ by Nadir Shakoor Khatti
        </span>
      </p>

      {/* Dark/Light Toggle */}
      <div className="flex items-center space-x-3 mb-6">
        <BsSunFill className={`w-5 h-5 ${darkMode ? "text-yellow-300/40" : "text-yellow-400"}`} />

        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            className="sr-only"
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
          />

          <div
            className={`w-12 h-6 rounded-full flex items-center justify-between px-1 transition
              ${darkMode ? "bg-blue-700" : "bg-yellow-200"}`}
          >
            <BsSunFill className={`w-4 h-4 ${darkMode ? "opacity-0" : "opacity-100"}`} />
            <BsMoonFill className={`w-4 h-4 ${darkMode ? "opacity-100" : "opacity-0"}`} />
          </div>

          <div
            className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition
              ${darkMode ? "translate-x-6" : ""}`}
          />
        </label>

        <BsMoonFill className={`w-5 h-5 ${darkMode ? "text-blue-300" : "text-blue-200/40"}`} />
      </div>

      {/* Form Card */}
      <div
        className={`w-full max-w-md p-6 rounded-2xl backdrop-blur-md border shadow-xl transition-colors duration-500
          ${darkMode ? "bg-white/10 border-white/20" : "bg-white/60 border-gray-200"}`}
      >
        <h2 className="text-xl font-semibold mb-4 text-center">Add New User</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex items-center border-b border-gray-300 dark:border-white/40">
            <FiUser className="mr-2" />
            <input
              type="text"
              placeholder="Name"
              className="w-full p-2 bg-transparent focus:outline-none"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>

          <div className="flex items-center border-b border-gray-300 dark:border-white/40">
            <FiMail className="mr-2" />
            <input
              type="email"
              placeholder="Email"
              className="w-full p-2 bg-transparent focus:outline-none"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>

          <div className="flex items-center border-b border-gray-300 dark:border-white/40">
            <FiLock className="mr-2" />
            <input
              type="password"
              placeholder="Password"
              className="w-full p-2 bg-transparent focus:outline-none"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>

          <button className="w-full py-2 mt-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white">
            Add User
          </button>
        </form>
      </div>

      {/* Modern Users List */}
      <div className="w-full max-w-md mt-6 space-y-4">
        {users.length === 0 ? (
          <p className="text-center opacity-70">No users found</p>
        ) : (
          users.map((user) => (
            <div
              key={user._id}
              className={`flex flex-col sm:flex-row justify-between items-center gap-3 p-4 rounded-2xl backdrop-blur-lg border transition hover:scale-[1.02]
                ${darkMode ? "bg-white/10 border-white/20" : "bg-white/70 border-gray-200"}`}
            >
              <div className="flex items-center gap-3 w-full">
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-blue-500 text-white font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-semibold">{user.name}</h3>
                  <p className="text-sm opacity-70">{user.email}</p>
                </div>
              </div>

              <button
                onClick={() => deleteUser(user._id)}
                className="px-4 py-1 rounded-full bg-red-500 hover:bg-red-600 text-white text-sm"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;