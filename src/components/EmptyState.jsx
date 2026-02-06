import React from 'react';

const EmptyState = ({ filter }) => {
  const messages = {
    all: {
      title: "No tasks yet!",
      message: "Start by adding your first task above.",
      icon: "fas fa-clipboard-list"
    },
    active: {
      title: "No active tasks",
      message: "All tasks are completed or create new ones!",
      icon: "fas fa-check-circle"
    },
    completed: {
      title: "No completed tasks",
      message: "Complete some tasks to see them here.",
      icon: "fas fa-tasks"
    }
  };

  const { title, message, icon } = messages[filter];

  return (
    <div className="text-center py-16 animate-fade-in">
      <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900/30 dark:to-primary-800/30 mb-6">
        <i className={`${icon} text-4xl text-primary-600 dark:text-primary-400`}></i>
      </div>
      <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">
        {title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto mb-8">
        {message}
      </p>
      <div className="flex justify-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
        <div className="flex items-center">
          <div className="w-3 h-3 rounded-full bg-primary-500 mr-2"></div>
          <span>Click + to add tasks</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
          <span>Click circle to complete</span>
        </div>
      </div>
    </div>
  );
};

export default EmptyState;