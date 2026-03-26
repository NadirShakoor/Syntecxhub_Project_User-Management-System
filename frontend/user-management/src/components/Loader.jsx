// Loader.jsx
import { useEffect, useState } from "react";

export default function Loader({ onLoaded }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onLoaded, 800); // short delay before main app
          return 100;
        }
        return prev + 1;
      });
    }, 380); 
  }, [onLoaded]);

  return (
    <div className="fixed inset-0 flex flex-col justify-center items-center z-50 bg-blue-700">

      {/* Title */}
      <h1
        className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2 text-center tracking-wide text-white"
        style={{ fontFamily: "'Orbitron', sans-serif" }}
      >
        Welcome to User Management System
      </h1>

      {/* Author */}
      <p className="text-center text-xs sm:text-sm md:text-base italic mb-6 tracking-widest text-white/70">
        <span style={{ fontFamily: "Pacifico, cursive" }}>
          ✨ by Nadir Shakoor Khatti
        </span>
      </p>

      {/* Spinner */}
      <div className="w-20 h-20 border-4 border-white/30 border-t-white rounded-full animate-spin mb-6"></div>

      {/* Progress Bar */}
      <div className="w-64 sm:w-80 h-3 bg-white/20 rounded-full overflow-hidden mb-4">
        <div
          className="h-3 bg-white rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Progress Counter */}
      <p className="text-white font-medium text-sm sm:text-base">
        {progress}%
      </p>
    </div>
  );
}