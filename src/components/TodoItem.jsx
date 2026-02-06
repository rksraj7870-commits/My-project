import React, { useState } from 'react';

const TodoItem = ({ todo, toggleTodo, deleteTodo, editTodo, updatePriority }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const priorityColors = {
    high: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 border-red-200 dark:border-red-800',
    medium: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 border-yellow-200 dark:border-yellow-800',
    low: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 border-green-200 dark:border-green-800'
  };

  const priorityIcons = {
    high: 'fas fa-fire',
    medium: 'fas fa-chart-line',
    low: 'fas fa-leaf'
  };

  const handleSave = () => {
    if (editText.trim()) {
      editTodo(todo.id, editText.trim());
      setIsEditing(false);
    }
  };

  const handlePriorityChange = (priority) => {
    updatePriority(todo.id, priority);
  };

  return (
    <div className={`todo-item glass-effect rounded-xl p-4 shadow-lg ${todo.completed ? 'opacity-70' : ''}`}>
      <div className="flex items-center gap-4">
        <button
          onClick={() => toggleTodo(todo.id)}
          className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
            todo.completed
              ? 'bg-gradient-to-r from-green-400 to-emerald-500 border-green-400'
              : 'border-gray-300 dark:border-gray-600 hover:border-primary-500'
          }`}
        >
          {todo.completed && (
            <i className="fas fa-check text-white text-xs"></i>
          )}
        </button>

        <div className="flex-grow min-w-0">
          {isEditing ? (
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                className="flex-grow px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-500"
                autoFocus
                onKeyPress={(e) => e.key === 'Enter' && handleSave()}
              />
              <button
                onClick={handleSave}
                className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
              >
                Save
              </button>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setEditText(todo.text);
                }}
                className="px-3 py-1 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between">
              <div className="flex-grow">
                <p className={`text-lg ${todo.completed ? 'line-through text-gray-500 dark:text-gray-500' : 'text-gray-800 dark:text-gray-200'}`}>
                  {todo.text}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Created: {new Date(todo.createdAt).toLocaleDateString()}
                </p>
              </div>
              
              <div className="flex items-center gap-2 ml-4">
                <div className="relative group">
                  <button
                    className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${priorityColors[todo.priority]}`}
                  >
                    <i className={`${priorityIcons[todo.priority]} text-xs`}></i>
                    {todo.priority}
                  </button>
                  <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-gray-800 rounded-lg shadow-xl z-10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                    {['high', 'medium', 'low'].map(priority => (
                      <button
                        key={priority}
                        onClick={() => handlePriorityChange(priority)}
                        className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700 first:rounded-t-lg last:rounded-b-lg ${priority === todo.priority ? 'bg-gray-100 dark:bg-gray-700' : ''}`}
                      >
                        <i className={`${priorityIcons[priority]} mr-2`}></i>
                        {priority.charAt(0).toUpperCase() + priority.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setIsEditing(true)}
                  className="p-2 text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 transition-colors"
                  title="Edit"
                >
                  <i className="fas fa-edit"></i>
                </button>
                
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="p-2 text-gray-500 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400 transition-colors"
                  title="Delete"
                >
                  <i className="fas fa-trash"></i>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TodoItem;