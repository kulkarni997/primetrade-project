import { useEffect, useState } from 'react';
import API from '../api'; // Ensure you created the api.js utility earlier

const Dashboard = ({ onLogout }) => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');

  // Fetching - Industry standard: handle side effects in useEffect
  const fetchTasks = async () => {
    try {
      const { data } = await API.get('/tasks');
      setTasks(data);
    } catch (err) {
      console.error("Fetch failed", err);
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  // Create operation
  const addTask = async (e) => {
    e.preventDefault();
    await API.post('/tasks', { title });
    setTitle('');
    fetchTasks();
  };

  // Delete operation
  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">My Tasks</h1>
        <button onClick={onLogout} className="bg-red-500 text-white px-4 py-2 rounded">Logout</button>
      </div>

      <form onSubmit={addTask} className="mb-8 flex gap-2">
        <input 
          value={title} 
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New Task Title" 
          className="flex-1 p-2 border rounded shadow-sm"
        />
        <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">Add</button>
      </form>

      <div className="grid gap-4">
        {tasks.map(task => (
          <div key={task._id} className="bg-white p-4 rounded shadow flex justify-between items-center">
            <span className="text-lg">{task.title}</span>
            <button onClick={() => deleteTask(task._id)} className="text-red-600 hover:underline">Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;