import { Moon, Sun } from 'lucide-react';
import React from 'react';

const ThemeToggle = ({ darkMode, setDarkMode }) => {
    console.log("darkMode",darkMode);
  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="relative p-3 rounded-full bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
      aria-label="Toggle theme"
    >
      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 hover:opacity-20 transition-opacity duration-300"></div>
      {darkMode ? (
        <Sun color="yellow"/>
      ) : (
        <Moon color= "white"/>
      )}
    </button>
  );
};

export default ThemeToggle;