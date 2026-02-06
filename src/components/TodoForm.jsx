import React, { useState } from 'react';

const TodoForm = ({ addTodo }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      addTodo(input.trim());
      setInput('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative group">
      <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 to-purple-500 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-500"></div>
      <div className="relative flex items-center bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="What needs to be done today?"
          className="flex-grow px-6 py-4 text-lg bg-transparent border-none outline-none text-gray-800 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500"
        />
        <button
          type="submit"
          className="px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold hover:from-primary-600 hover:to-primary-700 transition-all duration-300 transform hover:scale-105 active:scale-95"
        >
          <i className="fas fa-plus mr-2"></i>
          Add Task
        </button>
      </div>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 ml-2">
        Press Enter or click Add Task to create a new todo
      </p>
    </form>
  );
};

export default TodoForm;