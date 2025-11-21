import React from 'react';

const TaskCard = ({ task, onEdit, onDelete, onToggleStatus }) => {
    // Check if task is overdue
    const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status === 'pending';

    // Format date
    const formatDate = (dateString) => {
        if (!dateString) return null;
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    };

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'high':
                return 'badge-high';
            case 'medium':
                return 'badge-medium';
            case 'low':
                return 'badge-low';
            default:
                return 'badge-medium';
        }
    };

    return (
        <div className={`card p-6 animate-fade-in ${isOverdue ? 'ring-2 ring-red-500 dark:ring-red-600' : ''}`}>
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                        <h3 className={`text-lg font-semibold ${task.status === 'completed' ? 'line-through text-gray-500 dark:text-gray-400' : 'text-gray-900 dark:text-gray-100'}`}>
                            {task.title}
                        </h3>
                    </div>

                    {/* Badges */}
                    <div className="flex flex-wrap gap-2">
                        <span className={`badge ${getPriorityColor(task.priority)}`}>
                            {task.priority.toUpperCase()}
                        </span>
                        <span className={`badge ${task.status === 'completed' ? 'badge-completed' : 'badge-pending'}`}>
                            {task.status === 'completed' ? '✓ Completed' : '○ Pending'}
                        </span>
                        {isOverdue && (
                            <span className="badge bg-red-600 text-white animate-pulse">
                                🔥 OVERDUE
                            </span>
                        )}
                    </div>
                </div>

                {/* Status Toggle */}
                <button
                    onClick={() => onToggleStatus(task)}
                    className={`ml-4 p-2 rounded-lg transition-all duration-200 ${task.status === 'completed'
                            ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-400 hover:text-green-600 dark:hover:text-green-400'
                        }`}
                    title={task.status === 'completed' ? 'Mark as pending' : 'Mark as completed'}
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                </button>
            </div>

            {/* Description */}
            {task.description && (
                <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">
                    {task.description}
                </p>
            )}

            {/* Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                    {task.dueDate && (
                        <div className="flex items-center">
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <span className={isOverdue ? 'text-red-600 dark:text-red-400 font-semibold' : ''}>
                                {formatDate(task.dueDate)}
                            </span>
                        </div>
                    )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                    <button
                        onClick={() => onEdit(task)}
                        className="p-2 text-primary-600 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-all duration-200"
                        title="Edit task"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                    </button>
                    <button
                        onClick={() => onDelete(task)}
                        className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all duration-200"
                        title="Delete task"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TaskCard;
