import React, { useEffect, useState } from "react";
import StudyPlanner from "./components/StudyPlanner";
import Footer from "./components/Footer";
import "./App.css";

const App = () => {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center pb-24 px-4 bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300">

      <div className="absolute top-4 right-4">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="bg-gray-300 dark:bg-gray-700 text-sm text-gray-800 dark:text-white px-3 py-1 rounded hover:scale-105 transition"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>

      <h1 className="text-3xl font-bold text-center mb-6">
        📚 Planificador de Estudios
      </h1>

      <StudyPlanner />
      <Footer />
    </div>
  );
};

export default App;