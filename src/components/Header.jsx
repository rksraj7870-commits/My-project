import React from 'react';
import ThemeToggle from './ThemeToggle';

const Header = ({ darkMode, setDarkMode }) => {
  return (
    <header className="flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex items-center space-x-3">
        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-primary-500 to-purple-500 rounded-full blur opacity-30 animate-pulse"></div>
          <div className="relative w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center shadow-xl">
            <i className="fas fa-check-double text-white text-xl"></i>
          </div>
        </div>
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
            SparkTask
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
            Your productivity companion
          </p>
        </div>
      </div>
      
      <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
    </header>
  );
};

export default Header;