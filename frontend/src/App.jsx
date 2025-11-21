import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import AddTaskForm from './components/AddTaskForm';
import TaskList from './components/TaskList';
import EditTaskModal from './components/EditTaskModal';
import DeleteConfirmDialog from './components/DeleteConfirmDialog';
import { taskAPI } from './services/api';

function App() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(() => {
    // Check localStorage for saved preference
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState(null);

  // Apply dark mode class to document
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  // Fetch tasks on mount
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await taskAPI.getAllTasks();
      setTasks(response.data);
    } catch (err) {
      setError('Failed to load tasks. Please check if the backend server is running.');
      console.error('Error fetching tasks:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddTask = async (taskData) => {
    try {
      const response = await taskAPI.createTask(taskData);
      setTasks((prev) => [response.data, ...prev]);
      return response;
    } catch (err) {
      console.error('Error creating task:', err);
      throw err;
    }
  };

  const handleUpdateTask = async (id, taskData) => {
    try {
      const response = await taskAPI.updateTask(id, taskData);
      setTasks((prev) =>
        prev.map((task) => (task._id === id ? response.data : task))
      );
      return response;
    } catch (err) {
      console.error('Error updating task:', err);
      throw err;
    }
  };

  const handleDeleteTask = async () => {
    if (!deletingTask) return;

    try {
      setIsDeleting(true);
      await taskAPI.deleteTask(deletingTask._id);
      setTasks((prev) => prev.filter((task) => task._id !== deletingTask._id));
      setDeletingTask(null);
    } catch (err) {
      console.error('Error deleting task:', err);
      alert('Failed to delete task. Please try again.');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleToggleStatus = async (task) => {
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    try {
      await handleUpdateTask(task._id, { status: newStatus });
    } catch (err) {
      console.error('Error toggling task status:', err);
    }
  };

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg animate-slide-down">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-red-600 dark:text-red-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-red-600 dark:text-red-400">{error}</p>
              <button
                onClick={fetchTasks}
                className="ml-auto text-sm text-red-600 dark:text-red-400 hover:underline"
              >
                Retry
              </button>
            </div>
          </div>
        )}

        {/* Add Task Form */}
        <AddTaskForm onAddTask={handleAddTask} />

        {/* Task List */}
        <TaskList
          tasks={tasks}
          onEdit={setEditingTask}
          onDelete={setDeletingTask}
          onToggleStatus={handleToggleStatus}
          isLoading={isLoading}
        />
      </main>

      {/* Edit Modal */}
      {editingTask && (
        <EditTaskModal
          task={editingTask}
          onClose={() => setEditingTask(null)}
          onUpdate={handleUpdateTask}
        />
      )}

      {/* Delete Confirmation Dialog */}
      {deletingTask && (
        <DeleteConfirmDialog
          task={deletingTask}
          onConfirm={handleDeleteTask}
          onCancel={() => setDeletingTask(null)}
          isDeleting={isDeleting}
        />
      )}
    </div>
  );
}

export default App;
