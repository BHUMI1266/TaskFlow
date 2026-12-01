import { useState, useEffect } from "react";
import "./App.css";
import axios from "axios";

import {
  LayoutDashboard,
  ListTodo,
  CheckCircle,
  Clock,
  Plus,
  Search,
  Bell,
  UserRound,
  X,
  Trash2,
  Pencil,
  PlayCircle,
} from "lucide-react";

function App() {
  // States
  const [showTaskForm, setShowTaskForm] = useState(false);

  const [taskData, setTaskData] = useState({
    title: "",
    description: "",
    priority: "Medium",
    status: "Pending",
    dueDate: "",
  });

  const [editingTaskId, setEditingTaskId] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [toast, setToast]=useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [activeMenu, setActiveMenu] = useState("Dashboard");

  const showToast =(message) =>{
      setToast(message);

      setTimeout(() => {
        setToast("");

      }, 3000);
  };
  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setTaskData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Fetch tasks from backend
  const fetchTasks = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/tasks"
      );

      setTasks(response.data.tasks);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  // Fetch tasks when component loads
  useEffect(() => {
    fetchTasks();
  }, []);

  // Delete task
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );
    
    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:5000/api/tasks/${id}`
      );

      setTasks((prevTasks) =>
        prevTasks.filter((task) => task._id !== id)
      );
      showToast("Task deleted successfully!");
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  // Edit task
  const handleEdit = (task) => {
    setTaskData({
      title: task.title,
      description: task.description,
      priority: task.priority,
      status: task.status,
      dueDate: task.dueDate
        ? new Date(task.dueDate).toISOString().split("T")[0]
        : "",
    });

    setEditingTaskId(task._id);
    setShowTaskForm(true);
  };
  // Change task status
    const handleStatusChange = async (task, newStatus) => {
      try {
        const updatedTask = {
          ...task,
          status: newStatus,
        };

        const response = await axios.put(
          `http://localhost:5000/api/tasks/${task._id}`,
          updatedTask
        );

        setTasks((prevTasks) =>
          prevTasks.map((t) =>
            t._id === task._id ? response.data.task : t
          )
        );
      } catch (error) {
        console.error("Error updating task status:", error);
      }
    };
  // Close modal and reset form
  const handleCloseModal = () => {
    setShowTaskForm(false);
    setEditingTaskId(null);

    setTaskData({
      title: "",
      description: "",
      priority: "Medium",
      status: "Pending",
      dueDate: "",
    });
  };

  // Search and filter tasks
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesFilter =
      activeFilter === "All" ||
      task.status === activeFilter;

    return matchesSearch && matchesFilter;
  });

  // Create or update task
  const handleSubmit = async (e) => {
    e.preventDefault();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const selectedDate = new Date(taskData.dueDate);
    selectedDate.setHours(0, 0, 0, 0);

    if (taskData.dueDate && selectedDate < today) {
      alert("Due date cannot be in the past!");
      return;
    }
    try {
      if (editingTaskId) {
        // Update existing task
        const response = await axios.put(
          `http://localhost:5000/api/tasks/${editingTaskId}`,
          taskData
        );

        setTasks((prevTasks) =>
          prevTasks.map((task) =>
            task._id === editingTaskId
              ? response.data.task
              : task
          )
        );
        showToast("Task updated successfully!");
      } else {
        // Create new task
        const response = await axios.post(
          "http://localhost:5000/api/tasks",
          taskData
        );

        setTasks((prevTasks) => [
          ...prevTasks,
          response.data.task,
        ]);
        showToast("Task created successfully!");
      }

      handleCloseModal();
    } catch (error) {
      console.error("Error saving task:", error);
    }
  };

  // Statistics based on all tasks
  const totalTasks = tasks.length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  // Task completion percentage
  const completionPercentage =
  totalTasks === 0
    ? 0
    : Math.round((completedTasks / totalTasks) * 100);

  return (

    <div className="app-container">

      {toast && (
        <div className="toast">
          <CheckCircle size={20} />
          <span>{toast}</span>
        </div>
      )}

      {/* Sidebar */}
      <aside className="sidebar">

        <h2 className="logo">TaskFlow</h2>

        <nav>
          <ul>
    
            {/* Dashboard */}
            <li>
              <button
                className={
                  activeMenu === "Dashboard"
                    ? "sidebar-item active"
                    : "sidebar-item"
                }
                onClick={() => {
                  setActiveMenu("Dashboard");
                  setActiveFilter("All");
                }}
              >
                <LayoutDashboard size={18} />
                <span>Dashboard</span>
              </button>
            </li>

            {/* My Tasks */}
            <li>
              <button
                className={
                  activeMenu === "My Tasks"
                    ? "sidebar-item active"
                    : "sidebar-item"
                }
                onClick={() => {
                  setActiveMenu("My Tasks");
                  setActiveFilter("All");
                }}
              >
                <ListTodo size={18} />
                <span>My Tasks</span>
              </button>
            </li>

            {/* Pending */}
            <li>
              <button
                className={
                  activeMenu === "Pending"
                    ? "sidebar-item active"
                    : "sidebar-item"
                }
                onClick={() => {
                  setActiveMenu("Pending");
                  setActiveFilter("Pending");
                }}
              >
                <Clock size={18} />
                <span>Pending</span>
              </button>
            </li>

            {/* In Progress */}
            <li>
              <button
                className={
                  activeMenu === "In Progress"
                    ? "sidebar-item active"
                    : "sidebar-item"
                }
                onClick={() => {
                  setActiveMenu("In Progress");
                  setActiveFilter("In Progress");
                }}
              >
                <PlayCircle size={18} />
                <span>In Progress</span>
              </button>
            </li>

            {/* Completed */}
            <li>
              <button
                className={
                  activeMenu === "Completed"
                    ? "sidebar-item active"
                    : "sidebar-item"
                }
                onClick={() => {
                  setActiveMenu("Completed");
                  setActiveFilter("Completed");
                }}
              >
                <CheckCircle size={18} />
                <span>Completed</span>
              </button>
            </li>

          </ul>
        </nav>

      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Navbar */}
        <header className="navbar">

          <h2>Dashboard</h2>

          <div className="navbar-right">

            {/* Search */}
            <div className="search-box">
              <Search size={18} />

              <input
                type="text"
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Notification */}
            <button className="icon-button">
              <Bell size={20} />
            </button>

            {/* Profile */}
            <div className="profile">
              <UserRound size={20} />
            </div>

          </div>

        </header>

        {/* Welcome Section */}
        {activeMenu === "Dashboard" && (
          <section className="welcome-section">

          <div>
            <h1>Welcome to TaskFlow 👋</h1>
            <p>Manage your tasks and stay productive.</p>
          </div>

          <button
            className="add-task-button"
            onClick={() => {
              setEditingTaskId(null);

              setTaskData({
                title: "",
                description: "",
                priority: "Medium",
                status: "Pending",
                dueDate: "",
              });

              setShowTaskForm(true);
            }}
          >
            <Plus size={18} />
            Add Task
          </button>

        </section>
        )}

        {/* Statistics */}
        {activeMenu === "Dashboard" && (
          <section className="stats-container">

          <div className="stat-card">
            <h3>Total Tasks</h3>
            <p>{totalTasks}</p>
          </div>

          <div className="stat-card">
            <h3>Pending</h3>
            <p>{pendingTasks}</p>
          </div>

          <div className="stat-card">
            <h3>Completed</h3>
            <p>{completedTasks}</p>
          </div>

            
        </section>
        )}

        {/* Progress Overview */}
      {activeMenu === "Dashboard" && (
        <section className="progress-section">
          <div className="progress-header">
            <h2>Task Progress</h2>
            <span>{completionPercentage}% Completed</span>
          </div>

          <div className="progress-bar-container">
            <div
              className="progress-bar"
              style={{ width: `${completionPercentage}%` }}
            ></div>
          </div>

          <p>
            {completedTasks} of {totalTasks} tasks completed
          </p>
        </section>
      )}
      {/* Recent Tasks - Dashboard */}
        {activeMenu === "Dashboard" && (
          <section className="task-section">
            <div className="task-section-header">
              <h2>Recent Tasks</h2>
            </div>

            {tasks.length === 0 ? (
              <p>No tasks available.</p>
            ) : (
              tasks.slice(-5).reverse().map((task) => (
                <div className="task-card" key={task._id}>
                  <h3>{task.title}</h3>
                  <p>{task.description}</p>

                  <div className="task-details">
                    <span className={`priority ${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>

                    <select
                        className={`status-dropdown ${task.status
                          .toLowerCase()
                          .replace(" ", "-")}`}
                        value={task.status}
                        onChange={(e) =>
                          handleStatusChange(task, e.target.value)
                        }
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                    </select>
                    
                     {/* Task Actions */}
                <div className="task-actions">

                  <button
                    className="edit-button"
                    onClick={() => handleEdit(task)}
                  >
                    <Pencil size={16} />
                    Edit
                  </button>

                  <button
                    className="delete-button"
                    onClick={() => handleDelete(task._id)}
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>

                </div>
                  </div>
                </div>
              ))
            )}
          </section>
        )}

        {/* Task Section */}
        {activeMenu !== "Dashboard" && (
          <section className="task-section">

          <div className="task-section-header">
            <h2>My Tasks</h2>
          </div>
            {/* Empty State */}
            {filteredTasks.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📋</div>
                <h3>No tasks found!</h3>
                <p>
                  {searchTerm
                    ? "Try searching with a different keyword."
                    : activeFilter !== "All"
                    ? `No ${activeFilter} tasks available.`
                    : "Start by adding your first task."}
                </p>
              </div>
            ) : (
          
            filteredTasks.map((task) => (

              <div className="task-card" key={task._id}>

                <h3>{task.title}</h3>

                <p>{task.description}</p>

                {/* Task Details */}
                <div className="task-details">

                  <span
                    className={`priority ${task.priority.toLowerCase()}`}
                  >
                    {task.priority}
                  </span>

                  
                    <select
                      className={`status-dropdown ${task.status
                        .toLowerCase()
                        .replace(" ", "-")}`}
                      value={task.status}
                      onChange={(e) =>
                        handleStatusChange(task, e.target.value)
                      }
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                                      

                  <span className="due-date">
                    Due:{" "}
                    {task.dueDate
                      ? new Date(task.dueDate).toLocaleDateString()
                      : "No due date"}
                  </span>

                </div>

                {/* Task Actions */}
                <div className="task-actions">

                  <button
                    className="edit-button"
                    onClick={() => handleEdit(task)}
                  >
                    <Pencil size={16} />
                    Edit
                  </button>

                  <button
                    className="delete-button"
                    onClick={() => handleDelete(task._id)}
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>

                </div>

              </div>

            ))

          )}

        </section>
        )}
      </main>

      {/* Add/Edit Task Modal */}
      {showTaskForm && (

        <div className="modal-overlay">

          <div className="task-modal">

            {/* Modal Header */}
            <div className="modal-header">

              <h2>
                {editingTaskId ? "Edit Task" : "Add Task"}
              </h2>

              <button
                className="close-button"
                onClick={handleCloseModal}
              >
                <X size={20} />
              </button>

            </div>

            {/* Task Form */}
            <form onSubmit={handleSubmit}>

              {/* Title */}
              <div className="form-group">

                <label>Task Title</label>

                <input
                  type="text"
                  name="title"
                  placeholder="Enter task title"
                  value={taskData.title}
                  onChange={handleChange}
                  required
                />

              </div>

              {/* Description */}
              <div className="form-group">

                <label>Description</label>

                <textarea
                  name="description"
                  placeholder="Enter task description"
                  rows="4"
                  value={taskData.description}
                  onChange={handleChange}
                />

              </div>

              {/* Priority and Status */}
              <div className="form-row">

                <div className="form-group">

                  <label>Priority</label>

                  <select
                    name="priority"
                    value={taskData.priority}
                    onChange={handleChange}
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>

                </div>

                <div className="form-group">

                  <label>Status</label>

                  <select
                    name="status"
                    value={taskData.status}
                    onChange={handleChange}
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>

                </div>

              </div>

              {/* Due Date */}
              <div className="form-group">

                <label>Due Date</label>

                <input
                  type="date"
                  name="dueDate"
                  value={taskData.dueDate}
                  onChange={handleChange}
                />

              </div>

              {/* Modal Buttons */}
              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-button"
                  onClick={handleCloseModal}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="submit-button"
                >
                  {editingTaskId ? "Update Task" : "Create Task"}
                </button>
              
              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default App;