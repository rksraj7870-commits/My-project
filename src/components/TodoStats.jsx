import React from 'react';

const TodoStats = ({ todos }) => {
  const completed = todos.filter(todo => todo.completed).length;
  const total = todos.length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  const highPriority = todos.filter(todo => todo.priority === 'high').length;
  const mediumPriority = todos.filter(todo => todo.priority === 'medium').length;
  const lowPriority = todos.filter(todo => todo.priority === 'low').length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="glass-effect rounded-xl p-6 text-center shadow-lg">
        <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">{total}</div>
        <div className="text-gray-600 dark:text-gray-400 font-medium">Total Tasks</div>
        <div className="mt-3 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-primary-500 to-primary-600 transition-all duration-1000"
            style={{ width: '100%' }}
          ></div>
        </div>
      </div>

      <div className="glass-effect rounded-xl p-6 text-center shadow-lg">
        <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">{completed}</div>
        <div className="text-gray-600 dark:text-gray-400 font-medium">Completed</div>
        <div className="mt-3 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-green-500 to-green-600 transition-all duration-1000"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      </div>

      <div className="glass-effect rounded-xl p-6 text-center shadow-lg">
        <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">{total - completed}</div>
        <div className="text-gray-600 dark:text-gray-400 font-medium">Pending</div>
        <div className="mt-3 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-yellow-500 to-yellow-600 transition-all duration-1000"
            style={{ width: `${100 - percentage}%` }}
          ></div>
        </div>
      </div>

      <div className="glass-effect rounded-xl p-6 shadow-lg">
        <div className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">Priority Breakdown</div>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span className="text-gray-600 dark:text-gray-400">High</span>
            </div>
            <span className="font-semibold">{highPriority}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <span className="text-gray-600 dark:text-gray-400">Medium</span>
            </div>
            <span className="font-semibold">{mediumPriority}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-gray-600 dark:text-gray-400">Low</span>
            </div>
            <span className="font-semibold">{lowPriority}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TodoStats;